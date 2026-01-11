
<template>
  <div class="app-container">
    <el-card>
      <div slot="header" class="clearfix">
        <span style="font-weight: bold; border-left: 4px solid #42b983; padding-left: 10px;">农产品信息上链录入</span>
      </div>
      
      <el-form ref="form" :model="form" label-width="120px" :rules="rules" v-loading="loading" element-loading-text="正在进行国密加密并上传至区块链...">
        <el-row>
          <el-col :span="12">
             <el-form-item label="溯源码生成" prop="traceability_code">
                <el-input v-model="form.traceability_code" placeholder="系统自动生成/扫码录入">
                    <el-button slot="append" icon="el-icon-refresh" @click="generateCode"></el-button>
                </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品名称" prop="productName">
              <el-input v-model="form.productName" placeholder="例如：阿克苏苹果"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="产地信息" prop="origin">
          <el-input v-model="form.origin" placeholder="详细到农场/地块"></el-input>
        </el-form-item>

        <el-row>
          <el-col :span="8">
            <el-form-item label="负责人" prop="farmer">
               <el-input v-model="form.farmer"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
             <el-form-item label="种植时间">
                <el-date-picker type="date" placeholder="选择日期" v-model="form.plantTime" style="width: 100%;"></el-date-picker>
             </el-form-item>
          </el-col>
           <el-col :span="8">
             <el-form-item label="采摘时间">
                <el-date-picker type="date" placeholder="选择日期" v-model="form.pickingTime" style="width: 100%;"></el-date-picker>
             </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="质检报告/图片">
          <el-upload
            class="upload-demo"
            drag
            action="#"
            :auto-upload="false"
            :on-change="handleFileChange"
            multiple>
            <i class="el-icon-upload"></i>
            <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
            <div class="el-upload__tip" slot="tip">文件将存储至IPFS分布式网络，仅哈希上链</div>
          </el-upload>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="onSubmit">立即上链</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 成功后的凭证弹窗 -->
    <el-dialog
      title="上链成功凭证"
      :visible.sync="dialogVisible"
      width="50%">
      <div style="text-align: center;">
         <i class="el-icon-success" style="font-size: 60px; color: #67C23A;"></i>
         <h3>数据已写入 Hyperledger Fabric 账本</h3>
      </div>
      <el-descriptions :column="1" border>
        <el-descriptions-item label="溯源码">{{ result.traceability_code }}</el-descriptions-item>
        <el-descriptions-item label="交易哈希 (TxID)">
            <span style="color: #409EFF; font-family: monospace;">{{ result.txid }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="IPFS CID">
            <span style="color: #E6A23C; font-family: monospace;">{{ result.cid || 'N/A' }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="时间戳">{{ new Date().toLocaleString() }}</el-descriptions-item>
      </el-descriptions>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { uplink, ipfsUpload } from '@/api/trace'

export default {
  data() {
    return {
      loading: false,
      dialogVisible: false,
      form: {
        traceability_code: '',
        productName: '',
        origin: '',
        farmer: '',
        plantTime: '',
        pickingTime: '',
        status: '已采摘',
        logistics: '暂无',
        temperature: '常温',
        quality: '合格'
      },
      file: null,
      result: {},
      rules: {
        traceability_code: [{ required: true, message: '请输入或生成溯源码',QrTrigger: 'blur' }],
        productName: [{ required: true, message: '请输入产品名称', trigger: 'blur' }],
        origin: [{ required: true, message: '请输入产地', trigger: 'blur' }]
      }
    }
  },
  mounted() {
      this.generateCode();
  },
  methods: {
    generateCode() {
        const date = new Date();
        const str = date.getFullYear().toString() + (date.getMonth() + 1).toString().padStart(2,'0') + date.getDate().toString().padStart(2,'0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        this.form.traceability_code = 'TR' + str + random;
    },
    handleFileChange(file) {
        this.file = file;
    },
    onSubmit() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          this.loading = true;
          try {
            let cid = '';
            // 1. 如果有文件，先上传IPFS
            if(this.file) {
                const ipfsRes = await ipfsUpload(this.file);
                cid = ipfsRes.cid;
            }

            // 2. 数据上链
            const submitData = {
                ...this.form,
                ipfscid: cid
            };
            
            const res = await uplink(submitData);
            
            // 3. 成功展示
            this.loading = false;
            this.result = { ...res, cid };
            this.dialogVisible = true;
            this.resetForm();
            this.generateCode(); // 准备下一个

          } catch (error) {
             this.loading = false;
             this.$message.error('上链失败: ' + error.message);
          }
        } else {
          return false;
        }
      });
    },
    resetForm() {
      // 简单重置，保留部分默认值
      this.form.productName = '';
      this.form.origin = '';
      this.file = null;
    }
  }
}
</script>
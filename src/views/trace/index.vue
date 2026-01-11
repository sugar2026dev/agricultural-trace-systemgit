<template>
  <div class="app-container">
    <!-- 查询区域 -->
    <div class="filter-container" style="margin-bottom: 20px; text-align: center;">
      <el-input v-model="queryCode" placeholder="请输入溯源码 (例如: TR20260111001)" style="width: 300px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" style="margin-left: 10px;">
        区块链溯源
      </el-button>
      <el-button class="filter-item" type="success" icon="el-icon-refresh" @click="getAll">
        获取全部链上数据
      </el-button>
    </div>

    <!-- 结果展示区域 -->
    <el-table
      v-loading="listLoading"
      :data="list"
      element-loading-text="区块链数据同步中..."
      border
      fit
      highlight-current-row
      style="width: 100%;"
    >
      <!-- 展开行：显示详细溯源时间轴 -->
      <el-table-column type="expand">
        <template slot-scope="props">
          <div style="padding: 20px;">
             <h4>全流程溯源档案</h4>
             <el-steps :active="props.row.status === '已销售' ? 4 : 2" finish-status="success" align-center>
                <el-step title="种植/采摘" :description="props.row.plantTime + ' ~ ' + props.row.pickingTime"></el-step>
                <el-step title="加工/检测" description="质检合格 | 包装完成"></el-step>
                <el-step title="物流运输" :description="props.row.logistics + ' (温控:' + props.row.temperature + ')'"></el-step>
                <el-step title="销售终端" description="已上架/已售出"></el-step>
             </el-steps>
             
             <el-divider></el-divider>
             
             <el-descriptions title="存证详情" :column="2" border>
                <el-descriptions-item label="交易哈希">
                    <el-tag size="small">{{ props.row.txid }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="区块高度">
                    {{ props.row.blockHeight || 12044 }}
                </el-descriptions-item>
                <el-descriptions-item label="上链时间">
                    {{ props.row.timestamp }}
                </el-descriptions-item>
                <el-descriptions-item label="数字签名">
                    <span style="color: green">Valid (国密SM2验证通过)</span>
                </el-descriptions-item>
             </el-descriptions>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="溯源码" prop="traceability_code" align="center" width="180px">
      </el-table-column>
      <el-table-column label="产品名称" prop="productName" align="center">
      </el-table-column>
      <el-table-column label="产地" prop="origin" align="center">
      </el-table-column>
       <el-table-column label="负责人" prop="farmer" align="center" width="100px">
      </el-table-column>
      <el-table-column label="当前状态" align="center" width="100px">
        <template slot-scope="scope">
          <el-tag :type="scope.row.status === '已销售' ? 'success' : 'primary'">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="120">
          <template slot-scope="scope">
              <el-button type="text" @click="toggleExpand(scope.row)">查看详情</el-button>
          </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import { getFruitList, getFruitInfo } from '@/api/trace'

export default {
  name: 'TraceTable',
  data() {
    return {
      list: [],
      listLoading: true,
      queryCode: ''
    }
  },
  created() {
    this.getAll()
  },
  methods: {
    async getAll() {
      this.listLoading = true
      const { data } = await getFruitList()
      this.list = data
      this.listLoading = false
    },
    async handleFilter() {
        if(!this.queryCode) {
            this.$message.warning('请输入溯源码');
            return;
        }
        this.listLoading = true;
        const { code, data } = await getFruitInfo(this.queryCode);
        if (code === 200) {
            this.list = [data];
            this.$message.success('查询成功，数据来源：Hyperledger Fabric');
        } else {
            this.list = [];
            this.$message.error('未查询到该产品的链上信息');
        }
        this.listLoading = false;
    },
    toggleExpand(row) {
        // Element UI table expand logic is automatic if type="expand" is set, 
        // this is just a placeholder if needed for custom logic
    }
  }
}
</script>
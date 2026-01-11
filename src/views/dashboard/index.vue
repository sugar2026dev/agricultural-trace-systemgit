
<template>
  <div class="dashboard-container">
    <div class="dashboard-text">欢迎进入农产品溯源管理系统</div>
    <div class="role-text">当前身份: <span style="color: #42b983">{{ name }}</span></div>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="6">
        <el-card shadow="hover" class="box-card">
          <div slot="header" class="clearfix">
            <span>总上链数据</span>
          </div>
          <div class="card-num">1,204 条</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="box-card">
          <div slot="header" class="clearfix">
            <span>今日新增</span>
          </div>
          <div class="card-num" style="color: #67C23A">+ 15 条</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="box-card">
          <div slot="header" class="clearfix">
            <span>参与节点</span>
          </div>
          <div class="card-num">8 个</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="box-card">
          <div slot="header" class="clearfix">
            <span>区块高度</span>
          </div>
          <div class="card-num">12,044</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card style="margin-top: 20px;">
        <div slot="header">
            <span>最新上链动态</span>
        </div>
        <el-timeline>
            <el-timeline-item timestamp="2025-10-25 14:20:00" placement="top" color="#42b983">
            <el-card>
                <h4>新一批次 [阿克苏冰糖心苹果] 录入成功</h4>
                <p>操作人: 王建国 | 交易哈希: 0x8f2d3a...</p>
            </el-card>
            </el-timeline-item>
            <el-timeline-item timestamp="2025-10-25 10:12:00" placement="top">
            <el-card>
                <h4>物流状态更新: [赣南脐橙] 已到达北京集散中心</h4>
                <p>操作人: 京东物流 | 交易哈希: 0x7e1b2c...</p>
            </el-card>
            </el-timeline-item>
        </el-timeline>
    </el-card>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Dashboard',
  computed: {
    ...mapGetters([
      'name'
    ])
  }
}
</script>

<style lang="scss" scoped>
.dashboard {
  &-container {
    margin: 30px;
  }
  &-text {
    font-size: 30px;
    line-height: 46px;
    font-weight: bold;
  }
}
.role-text {
    font-size: 16px;
    color: #666;
    margin-bottom: 20px;
}
.card-num {
    font-size: 24px;
    font-weight: bold;
    text-align: center;
    color: #303133;
}
</style>
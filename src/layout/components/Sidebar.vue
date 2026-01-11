
<template>
  <div class="sidebar-container">
    <el-menu
      :default-active="activeMenu"
      background-color="#2b2f3a"
      text-color="#bfcbd9"
      active-text-color="#42b983"
      :unique-opened="false"
      :collapse-transition="false"
      mode="vertical"
    >
      <div style="height: 50px; line-height: 50px; text-align: center; color: white; font-weight: bold; font-size: 14px;">
        农产品溯源平台
      </div>
      <router-link to="/">
        <el-menu-item index="/dashboard">
          <i class="el-icon-s-data"></i>
          <span slot="title">系统概览</span>
        </el-menu-item>
      </router-link>
      <router-link to="/uplink/index">
        <el-menu-item index="/uplink/index">
          <i class="el-icon-upload"></i>
          <span slot="title">数据上链</span>
        </el-menu-item>
      </router-link>
      <router-link to="/trace/index">
        <el-menu-item index="/trace/index">
          <i class="el-icon-search"></i>
          <span slot="title">溯源查询</span>
        </el-menu-item>
      </router-link>
    </el-menu>
  </div>
</template>

<script>
export default {
  computed: {
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    }
  }
}
</script>
<style>
.sidebar-container {
    height: 100%;
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 1001;
    overflow: hidden;
    width: 210px;
}
.sidebar-container a {
    text-decoration: none;
}
</style>
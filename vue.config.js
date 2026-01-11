'use strict'
const path = require('path')

function resolve(dir) {
  return path.join(__dirname, dir)
}

module.exports = {
  publicPath: './', // 使用相对路径
  outputDir: 'dist',
  assetsDir: 'static',
  lintOnSave: false, // 关闭代码检查，防止报错中断
  productionSourceMap: false,
  devServer: {
    port: 9528,
    open: false, // 禁止自动打开浏览器（因为是在服务器上）
    overlay: {
      warnings: false,
      errors: true
    },
    // 【关键修复】：允许所有域名/IP访问，解决 Invalid Host header 问题
    disableHostCheck: true,
    // 允许跨域
    headers: {
      'Access-Control-Allow-Origin': '*',
    }
  },
  configureWebpack: {
    name: '农产品全流程溯源系统',
    resolve: {
      alias: {
        '@': resolve('src')
      }
    }
  },
  // 确保 svg-sprite-loader 正确配置，否则图标会导致白屏
  chainWebpack(config) {
    config.module
      .rule('svg')
      .exclude.add(resolve('src/icons'))
      .end()
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })
      .end()
  }
}
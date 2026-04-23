// 跨域配置
module.exports = {
  publicPath: './',

  devServer: {
    historyApiFallback: true,   // ✅ 关键：刷新时回退到 index.html
    proxy: {
      '/api': {
        target: 'http://localhost:9090',
        changeOrigin: true,
        pathRewrite: {
          '^/api': ''
        }
      }
    }
  }
}

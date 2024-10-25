/*=========================================================================================
  File Name: vue.config.js
  Description: configuration file of vue
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

// module.exports = {
//   publicPath: '/',
//   lintOnSave: false,
//   transpileDependencies: [
//     'vue-echarts',
//     'resize-detector'
//   ],
//   configureWebpack: {
//     optimization: {
//       splitChunks: {
//         chunks: 'all'
//       }
//     }
//   }
//   // devServer: {
//   //   overlay: {
//   //     warnings: true,
//   //     errors: true
//   //   }
//   // }
// }
const path = require("path");

module.exports = {
  publicPath: "/",
  lintOnSave: false,
  transpileDependencies: ["vue-echarts", "resize-detector"],
  configureWebpack: {
    optimization: {
      splitChunks: {
        chunks: "all",
      },
    },
    output: {
      filename: "js/[name].[hash].js", // Hash kullanılır
      chunkFilename: "js/[name].[hash].js", // Dinamik chunk'larda da hash kullanılır
      path: path.resolve(__dirname, "dist"),
    },
  },
};

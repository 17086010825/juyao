// /*
//  * @Description:
//  * @Version: 1.0
//  * @Autor: zengxianghui
//  * @Date: 2021-05-31 13:47:39
//  * @LastEditors: zengxianghui
//  * @LastEditTime: 2021-10-13 08:29:00
//  */
// import vue from 'vue'
// import axios from 'axios'
// import { Notification } from 'element-plus'
// import store from '../store'
// import errorCode from '@/const/errorCode'
// const fileUpload = axios.create({
//   baseURL: process.env.VUE_APP_UPLOAD_API,
//   timeout: 600000,
//   headers: { 'Content-Type': 'multipart/form-data' },
// })
//
// fileUpload.interceptors.request.use(
//   (config) => {
//     if (store.getters.token) {
//       // 让每个请求携带自定义token
//       config.headers['token'] = store.getters.token
//       // 用户名
//       config.headers['username'] = store.getters.name
//       // 发起请求的设备，方便后端排查问题
//       config.headers['access'] = 'PC'
//     }
//     return config
//   },
//   (error) => {
//     // Do something with request error
//     Promise.reject(error)
//   }
// )
// fileUpload.interceptors.response.use(
//   (response) => {
//     // 如果不是2000000直接return 返回状态码以及错误信息
//     if (
//       response.data.code !== 200 &&
//       (response.data.code || response.data.code === 0) &&
//       typeof response.data.code === 'number'
//     ) {
//       Notification({
//         title: `提示：状态码（${response.data.code}）`,
//         message: `信息：${response.data.message}`,
//         type: 'warning',
//         duration: '4500',
//       })
//       return response.data
//     }
//     return response.data
//   },
//   (error) => {
//     console.log(error.response)
//     if (error.response) {
//       const response = error.response.data
//
//       Notification({
//         title: `信息：${response.message}`,
//         message: `错误码：${response.code}`,
//         type: 'error',
//         duration: '4500',
//       })
//     } else {
//       const errMsg = error.toString()
//       let code = errMsg.slice(errMsg.indexOf('code') + 5)
//       if (errMsg.includes('timeout')) {
//         code = 'timeout'
//       }
//       if (errMsg.includes('Network Error')) {
//         code = 'Error'
//       }
//       if (errMsg.includes('cancelToken')) {
//         return
//       }
//       Notification({
//         title: errorCode[code] || errorCode['default'],
//         message: errMsg,
//         type: 'error',
//         duration: '4500',
//       })
//     }
//     return Promise.reject(error)
//   }
// )
// vue.config.productionTip = false
// vue.prototype.fileUpload = fileUpload

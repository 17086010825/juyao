/*
 * @Description: 临时性mock数据
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-14 08:54:52
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-23 16:50:55
 */
import axios from 'axios'

export const login = () => {
  return axios.get('./json/login.json')
}

export const getAsyncRoutes = () => {
  return axios.get('./json/route.json')
}

// export const test = () => {
//   return axios.get('./json/test.json')
// }

// 客源全部tab页list
export const getCustomerTabAll = () => {
  return axios.get('./json/customerTabAll.json')
}

// 客源已成交tab页list
export const getCustomerTabTraded = () => {
  return axios.get('./json/customerTabTraded.json')
}

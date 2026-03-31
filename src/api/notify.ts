import { http } from '../utils/http'

// PC菜单列表
export const notifyList = (data: object) => {
  return http.post(`/message/page`, { data })
}

// 消息通知-设置已读
export const setNotifyRead = (id) => {
  return http.put(`/message/read/${id}`)
}

// 消息通知-获取未读消息数量
export const getNotifyUnreadCount = () => {
  return http.get(`/message/count`)
}


// 消息通知-全部标记已读 TODO:缺接口          
export const setNotifyReadAll = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

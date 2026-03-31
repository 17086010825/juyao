/*
 * @Description: 消息通知
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 15:50:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-23 15:58:58
 */
import * as api from '@/api/notify'
import { ElNotification, ElMessageBox } from 'element-plus'

export default async (data = {}) => {
  if (Object.keys(data).length === 0) {
    return
  }

  ElNotification({
    title: '我是公告消息啊!',
    message: '突然来了一条公告',
    type: 'info',
  })

  //  ElNotification({
  //    title: 'Info',
  //    message: 'This is an info message',
  //    type: 'info',
  //  })
}

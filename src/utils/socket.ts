/*
 * @Description:socket
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 15:48:09
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-23 21:23:31
 */
import createSecondNotify from '@/utils/notify/secondLevelNotify'
import createThirdNotify from '@/utils/notify/thirdLevelNotify'
import { useNotifyStoreHook } from '@/store/modules/notify'

interface SocketRow {
  token: string
}

interface SocketResultType {
  /** 消息id */
  id: string
  /** 业务与id */
  businessId: string
  /** 消息数量 */
  count: number
  /** 消息级别 */
  level: number
  /** 消息类型 */
  type: string
  /** 消息分类（交易） */
  businessType: string
  /** 消息内容 */
  messageContent: string
}

const { VITE_SOCKET_URL } = import.meta.env

function connectionSocket(row: SocketRow) {
  const socket = new WebSocket(`${VITE_SOCKET_URL}/${row.token}`)

  // 连接成功时的回调
  socket.onopen = function (evt) {
    console.log(`%c socket连接成功`, `background: #222; color: #bada55`, evt)
  }

  /**
   * 接受消息时的回调
   */
  socket.onmessage = function (evt) {
    console.log(
      `%c 已接收到socket消息:`,
      `background: #222; color: #bada55`,
      evt,
    )
    const msgData = evt?.data || ({} as SocketResultType)

    // 一级消息仅更新消息数量
    if (msgData.level === 1) {
      useNotifyStoreHook().changeNotifyNum(msgData.count || 0)
    }

    // 二级消息，右上角提示
    if (msgData.level === 2) {
      useNotifyStoreHook().changeNotifyNum(msgData.count || 0)
      createSecondNotify({
        id: msgData.id,
        businessId: msgData.businessId,
        type: msgData.messageType,
        businessType: msgData.businessType,
        messageContent: msgData.messageContent,
      })
    }

    // 三级消息，屏幕中央提示
    if (msgData.level === 3) {
      useNotifyStoreHook().changeNotifyNum(msgData.count || 0)
      createThirdNotify({
        id: msgData.id,
        businessId: msgData.businessId,
        type: msgData.messageType,
        businessType: msgData.businessType,
        messageContent: msgData.messageContent,
      })
    }
  }

  // 关闭时的回调
  socket.onclose = function () {
    console.log(`%c socket已关闭`, `background: #222; color: #bada55`)
  }

  // 异常的回调
  socket.onerror = function (err) {
    console.log(`%c socket异常`, `background: #222; color: #bada55`, err)
  }
}

export default connectionSocket

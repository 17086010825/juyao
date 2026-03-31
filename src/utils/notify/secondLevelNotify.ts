/*
 * @Description: 二级消息通知（右上角消息通知）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-23 10:16:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 10:22:22
 */
import { ElNotification, ElMessageBox } from 'element-plus'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'
import { useNotifyStoreHook } from '@/store/modules/notify'
import useNotifyJump from '@/hook/useNotifyJump'
import * as api from '@/api/notify'

export default async (data) => {
  if (Object.keys(data).length === 0) {
    return
  }

  const handleClick = async () => {
    // 1.标记已读
    await api.setNotifyRead(data?.id)

    // 2.获取未读消息数量
    const res: any = await api.getNotifyUnreadCount()
    useNotifyStoreHook().changeNotifyNum(res.data || 0)

    // 3.跳转到消息对应详情
    useNotifyJump().jump(data)

    // 4.关闭所有消息
    ElNotification.closeAll()
  }

  ElNotification({
    icon: useRenderIcon('bell'),
    message: data?.messageContent,
    showClose: false,
    duration: 5000,
    onClick: handleClick,
  })
}

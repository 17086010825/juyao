/*
 * @Description: 三级消息通知（屏幕中心消息通知）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-23 10:16:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 10:22:27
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
    customClass: 'jy-third-level-notify',
    dangerouslyUseHTMLString: true,
    message: h('div', { class: 'jy-third-level-box' }, [
      h('div', { class: 'level-box-msg' }, 'Message can be '),
      h('div', { onClick: handleClick, class: 'level-box-btn' }, '查看详情'),
    ]),
    duration: 0,
  })
}

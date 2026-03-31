import { getHexAuth } from '@/utils/material/utils'
import { findByKey } from './index'
import { ElMessageBox } from 'element-plus'

export default function useMixin(getList = () => ({})) {
  const state = reactive({
    dialog: {
      visible: false,
      details: {},
      type: '',
    },
  })
  function dialogChange({ visible = false, type, details }: any = { visible: false }) {
    state.dialog.visible = visible
    state.dialog.type = type
    state.dialog.details = details
  }
  // 关闭弹窗
  function onClose() {
    state.dialog.visible = false
    state.dialog.details = {}
  }
  // 完成
  function complete() {
    onClose()
    getList()
  }
  function confirm(callback, type = '执行该操作') {
    ElMessageBox.confirm(`是否继续${type}!`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        callback()
      })
      .catch(() => ({}))
  }

  return {
    ...toRefs(state),

    confirm,
    dialogChange,
    onClose,
    complete,
    getHexAuth,
    findByKey,
  }
}

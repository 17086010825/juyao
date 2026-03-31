import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import {
  decorationMainPrepayCheckByUsername,
  decorationMainPrepayDeleteByUsername,
  decorationMainPrepayGetSupplierByList,
} from '@/api/renovation'

export default function ({ dealCode, dealId, type }) {
  const state = reactive({
    addButtonType: false, // 新增按钮
    list: [],
    dialog: {
      type: 0,
      visible: false,
      details: {},
    },
    checkStatusEnum: [
      { code: '', label: '待填写' },
      { code: null, label: '待填写' },
      { code: undefined, label: '待填写' },
      { code: '0', label: '已保存' },
      { code: '1', label: '提交待行政经理审核' },
      { code: '2', label: '行政经理审核通过' },
      { code: '3', label: '行政经理驳回 ' },
      { code: '4', label: '财务审核通过' },
      { code: '5', label: '财务审核驳回' },
      { code: '6', label: '已付款' },
      { code: '9', label: '已冲账' },
    ],
    checkOptions: {
      '': 'primary',
      null: 'primary',
      undefined: 'primary',
      '0': 'success',
      '1': 'primary',
      '2': 'success',
      '3': 'danger',
      '4': 'success',
      '5': 'danger',
      '6': 'success',
      '9': 'success',
    },
  })

  // 获取数据
  async function getList() {
    const res = await decorationMainPrepayGetSupplierByList({
      dealId,
      type,
      dealCode,
    })
    if (res.code === 200) {
      state.list = res.data.dmpList
      state.addButtonType = res.data.buttonType
    }
  }
  // 点击新增弹窗
  function openAdd() {
    dialogChange({ visible: true, type: 0 })
  }
  function dialogChange({ visible = false, type, details }: any = { visible: false }) {
    state.dialog.visible = visible
    state.dialog.type = type
    state.dialog.details = details
  }
  // 关闭弹窗
  function onClose() {
    state.dialog.visible = false
    state.dialog.details = {}
    getList()
  }
  // 保存之前选择预付款和银行
  function onNext(data) {
    dialogChange({ visible: true, type: 1, details: data })
  }
  // 返回到新增弹窗
  function onPrev(data) {
    dialogChange({ visible: true, type: 0 })
  }
  // 保存完成
  function saveFinished() {
    onClose()
    getList()
  }
  // 审核
  function onCheck(item, type) {
    if (type === 2) {
      dialogChange({ visible: true, type: 2, details: item })
      return
    }
    if (type === 1024) {
      dialogChange({ visible: true, type: 3, details: item })
      return
    }
    ElMessageBox.confirm(`继续？`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        if ([16, 32, 64].includes(type)) {
          const res = await decorationMainPrepayCheckByUsername({
            id: item.id,
            checkType: [16, 32, 64].indexOf(type) + 1,
          })
          if (res.code === 200) {
            successMessage('操作成功')
            await getList()
          }
        }
        if (type === 4) {
          const res = await decorationMainPrepayDeleteByUsername({
            id: item.id,
          })
          if (res.code === 200) {
            successMessage('作废成功')
            await getList()
          }
        }
      })
      .catch(() => ({}))
  }

  return {
    state,
    getList,
    openAdd,
    dialogChange,
    onClose,
    onNext,
    onPrev,
    saveFinished,
    onCheck,
  }
}

import { ElMessageBox } from 'element-plus'
import { mainPaymentCancel, mainPaymentList, mainPaymentOperation, mainPaymentPayment } from '@/api/renovation'
import { successMessage } from '@/utils/message'

export default function ({ type, dealId, dealCode }) {
  const data = reactive({
    list: [],
    addFlag: false,
    dialog: {
      visible: false,
      details: {},
      type: '',
    },
    checkStatusEnum: [
      { code: 0, name: '已保存' },
      { code: 1, name: '已提交' },
      { code: 2, name: '行政经理审核通过' },
      { code: 3, name: '财务审核通过' },
      { code: 4, name: '已付首款' },
      { code: 5, name: '出纳二次付款' },
      { code: 6, name: '行政经理驳回' },
      { code: 7, name: '行政经理反审核' },
      { code: 8, name: '财务驳回' },
      { code: 9, name: '作废' },
      { code: 10, name: '财务反审核' },
      { code: 11, name: '全部付款' },
      { code: 100, name: '已付款' },
    ],
    checkOptions: {
      0: 'primary',
      1: 'primary',
      2: 'success',
      3: 'success',
      4: 'success',
      5: 'success',
      6: 'danger',
      7: 'danger',
      8: 'danger',
      9: 'danger',
      10: 'danger',
      11: 'success',
      100: 'success',
    },
  })

  function onCreated() {
    getList()
  }
  onCreated()

  async function getList() {
    const res = await mainPaymentList({
      dealType: type,
      dealId,
      dealCode,
    })
    if (res.code === 200) {
      data.list = (res.data.paymentListVOS || []).reverse()
      data.addFlag = res.data.addButton
    }
  }

  function openAddDialog() {
    dialogChange({ visible: true, type: 0 })
  }

  function onCheck(item, type) {
    ElMessageBox.confirm('是否继续操作!', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        mainPaymentOperation({ subType: type, paymentId: item.id }).then((res) => {
          if (res.code === 200) {
            successMessage('操作成功')
            complete()
          }
        })
      })
      .catch(() => ({}))
  }

  function onDestroy(item) {
    ElMessageBox.confirm('是否继续作废!', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        mainPaymentCancel({ paymentId: item.id }).then((res) => {
          if (res.code === 200) {
            successMessage('作废成功')
            complete()
          }
        })
      })
      .catch(() => ({}))
  }

  function onCheckClick(item, type) {
    dialogChange({ visible: true, type: 1, details: { ...item, type } })
  }

  // 完成
  function complete() {
    onClose()
    getList()
  }
  function dialogChange({ visible = false, type, details }: any = { visible: false }) {
    data.dialog.visible = visible
    data.dialog.type = type
    data.dialog.details = details
  }
  // 关闭弹窗
  function onClose() {
    data.dialog.visible = false
    data.dialog.details = {}
  }
  return {
    data,
    onCreated,
    getList,
    openAddDialog,
    onCheck,
    onDestroy,
    onCheckClick,
    complete,
    dialogChange,
    onClose,
  }
}

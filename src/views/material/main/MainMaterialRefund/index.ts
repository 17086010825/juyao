import * as api from '@/api/renovation'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { showBtnHandler } from '@/views/material/hooks'
export default function ({ type, dealId, dealCode }) {
  const data = reactive({
    maxHeight: null,
    returnFlag: false,
    supplierCode: '', // 供应商code
    budgetId: '', // 预算单id
    refundList: [],
    tableData: [],
    dialogType: '',
    dialogData: {},
    mainStepOneRefundDialog: false, // 新增退料 step1
    mainStepTwoRefundDialog: false, // 新增退料 step2
    mainStepThreeRefundDialog: false, // 新增退料 step3
    mainSubmitRefundDialog: false, // 提交操作，选择主材文员(审核人)
  })

  function onCreated() {
    getList()
  }
  onCreated()

  async function getList() {
    const params = { dealType: type, dealCode }
    const res = await api.mainRefundBudgetList(params)
    if (res.code === 200) {
      const resData = res.data || {}
      data.returnFlag = resData.returnFlag
      data.refundList = (resData.returnVOList || []).map((v) => {
        const imageList = (v.returnImgUrls || []).map((image) => ({
          fullUrl: image,
        }))
        return { ...v, imageList }
      })
    }
  }

  function onAdd() {
    data.dialogType = 'step1'
    data.dialogData = {}
    data.mainStepOneRefundDialog = true
  }

  function handleCheckedSuppliers(row) {
    data.mainStepOneRefundDialog = false
    data.dialogType = 'firstAdd'
    data.dialogData = row
    data.supplierCode = row.supplierCode
    data.budgetId = row.budgetId
    data.mainStepTwoRefundDialog = true
  }

  function onSubmitAdd() {
    data.mainStepTwoRefundDialog = false
    data.mainStepThreeRefundDialog = false
    getList()
  }

  function addStepTwo(data: any = {}) {
    data.dialogType = 'continueAdd'
    data.mainStepThreeRefundDialog = false
    data.mainStepTwoRefundDialog = true
  }

  function onNextAdd(record: any = {}) {
    data.dialogType = record.type
    data.mainStepTwoRefundDialog = false
    data.mainStepThreeRefundDialog = true
  }

  function onSubmit(row) {
    data.dialogData = { returnId: row.id }
    data.mainSubmitRefundDialog = true
  }

  function onEdit(row) {
    data.supplierCode = row.supplierCode // 供应商编码
    data.budgetId = row.budgetId // 预算单id
    data.dialogType = 'edit'
    data.dialogData = { returnId: row.id }
    data.mainStepThreeRefundDialog = true
  }

  function onPass(row) {
    changeRefundStatus(row.id, 2, '是否确认审核通过')
  }

  function onReject(row) {
    changeRefundStatus(row.id, 3, '是否确认进行驳回操作')
  }

  function onReserve(row) {
    changeRefundStatus(row.id, 4, '是否确认进行反审核操作')
  }

  function setUnable(row) {
    changeRefundStatus(row.id, 9, '是否确认整单作废')
  }

  function changeRefundStatus(returnId, status, title) {
    ElMessageBox.confirm(`${title}?`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const params = { returnId, status } // 9:作废
        const res = await api.mainRefundChangeStatus(params)

        if (res.code === 200) {
          successMessage('操作成功!')
          getList()
        }
      })
      .catch(() => ({}))
  }

  function isEnable(number, row) {
    return showBtnHandler(number, row.buttonCode)
  }

  function indexFormat(index) {
    return index + 1
  }

  return {
    data,
    getList,
    onAdd,
    handleCheckedSuppliers,
    onSubmitAdd,
    addStepTwo,
    onNextAdd,
    onSubmit,
    onEdit,
    onPass,
    onReject,
    onReserve,
    setUnable,
    changeRefundStatus,
    isEnable,
    indexFormat,
  }
}

import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import * as api from '@/api/renovation'
import { showBtnHandler } from '@/views/material/hooks'

export default function ({ dealId, dealCode, type }) {
  const data = reactive({
    pos: 0,
    pos2: 0,
    pos3: 0,
    tableData: [],
    baseData: {} as any,
    spanArr: [],
    spanArr2: [],
    spanArr3: [],
    dialogType: '',
    dialogData: {} as any,
    firstLightBudgetDialog: false,
    secondLightBudgetDialog: false,
    unableHistoryDialog: false, // 作废预算单据
    receiveHistoryDialog: false, // 历史收料单
    lightRejectDialog: false, // 驳回原因
    submitLightBudgetDialog: false, // 提交选择审核人
    rejectDialog: false, // 逐条驳回操作
    projectManagerRejectDialog: false, // 整单驳回
  })

  function onCreated() {
    getList()
  }
  onCreated()

  async function getList() {
    const params = {
      type,
      dealId,
      dealCode,
    }
    const res = await api.lightBudgetList(params)
    if (res.code === 200) {
      const resData = res.data || {}
      let tableData = resData.dobdList || []
      tableData = tableData.filter((e) => {
        return !['0000000000000', '--'].includes(String(e.materialsCode))
      })
      // 添加合计
      if (tableData.length > 0) {
        tableData.push({
          id: 'summary',
          clerkName: Number(resData.total).toFixed(2),
        })
      }
      data.baseData = resData
      data.tableData = tableData
      setMergeList(tableData)
    }
  }

  function onAdd() {
    data.dialogType = 'firstAdd'
    data.firstLightBudgetDialog = true
  }

  function onEdit() {
    data.dialogType = 'edit'
    data.dialogData = {
      dealType: type,
      dealId,
      dealCode,
    }
    data.secondLightBudgetDialog = true
  }

  function onSubmit() {
    data.dialogData = {}
    data.submitLightBudgetDialog = true
  }

  function onFinalPass() {
    ElMessageBox.confirm('是否确认审核通过?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        if ([2, 7].includes(data.baseData.auditCondition)) {
          handleProjectManagerSubmit(1)
        } else {
          handleAdminManagerSubmit(1)
        }
      })
      .catch(() => ({}))
  }

  function onFinalReject() {
    // 工程经理
    if ([2, 7].includes(data.baseData.auditCondition)) {
      data.dialogType = 'reject'
      data.projectManagerRejectDialog = true
    } else {
      data.dialogType = 'admin-reject'
      data.dialogData = { auditType: 2 }
      data.rejectDialog = true
    }
  }

  function onFinalReserve() {
    // 工程经理
    if (data.baseData.auditCondition === 4) {
      data.dialogType = 'reserve'
      data.projectManagerRejectDialog = true
    } else {
      // 行政经理反审核
      handleAdminManagerSubmit(3)
    }
  }

  async function handleProjectManagerSubmit(auditType, remark = '') {
    const params = {
      auditType,
      type,
      dealCode,
      dealId,
      remark: '',
    }
    api.lightPassBudgetByProjectManager(params).then((res) => {
      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
  }

  async function handleAdminManagerSubmit(auditType, remark = '') {
    const params = {
      auditType,
      type,
      dealCode,
      dealId,
      remark: '',
    }
    api.lightPassBudgetByAdminManager(params).then((res) => {
      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
  }

  function onClerkPass(row) {
    ElMessageBox.confirm('是否确认审核通过该预算信息?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        api
          .lightPassBudgetByClerk({
            auditType: 1,
            dealCode,
            dealId,
            type,
            typename: row.typename,
            work: row.work,
          })
          .then((res) => {
            if (res.code === 200) {
              successMessage('操作成功!')
              getList()
            }
          })
      })
      .catch()
  }

  function onClerkReject(row) {
    data.dialogType = 'inline-reject'
    data.dialogData = row
    data.rejectDialog = true
  }

  function onClerkReserve(row) {
    ElMessageBox.confirm('是否确认执行反审核操作?', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        api
          .lightPassBudgetByClerk({
            auditType: 3,
            dealCode,
            dealId,
            type,
            typename: row.typename,
            work: row.work,
          })
          .then((res) => {
            if (res.code === 200) {
              successMessage('操作成功!')
              getList()
            }
          })
      })
      .catch()
  }

  function handleRejectSubmit(remark, row, dialogType) {
    data.rejectDialog = false

    // 逐条驳回（表格内操作）
    if (dialogType === 'inline-reject') {
      handleInlineRejectSubmit(remark, row)
    }

    // 整单驳回-行政经理操作
    if (dialogType === 'admin-reject') {
      handleAdminManagerSubmit(row.auditType, remark)
    }
  }

  function handleInlineRejectSubmit(remark, row) {
    api
      .lightPassBudgetByClerk({
        auditType: 2,
        dealCode,
        dealId,
        type,
        typename: row.typename,
        work: row.work,
        remark,
      })
      .then((res) => {
        if (res.code === 200) {
          successMessage('操作成功!')
          getList()
        }
      })
  }

  function addStepOne() {
    data.dialogType = 'continueAdd'
    data.secondLightBudgetDialog = false
    data.firstLightBudgetDialog = true
    console.log(data)
  }

  function onNextAdd(record: any = {}) {
    data.dialogType = record.type
    data.dialogData = {
      dealType: type,
      dealId,
      dealCode,
    }
    data.firstLightBudgetDialog = false
    data.secondLightBudgetDialog = true
  }

  function onSubmitAdd() {
    data.firstLightBudgetDialog = false
    data.secondLightBudgetDialog = false
    getList()
  }

  function showReceiveHistoryDetail() {
    this.jumpMaterial({
      path: '/lightHistory',
      dealCode,
      dealId,
      type,
    })
  }

  function isEnable(number) {
    return showBtnHandler(number, data.baseData.buttonType)
  }

  function isInnerEnable(number, buttonType) {
    return showBtnHandler(number, buttonType)
  }

  function setMergeList(value) {
    data.pos = 0
    data.pos2 = 0
    data.pos3 = 0
    data.spanArr = []
    data.spanArr2 = []
    data.spanArr3 = []
    for (const [i, element] of value.entries()) {
      if (i === 0) {
        data.pos = 0
        data.pos2 = 0
        data.pos3 = 0
        data.spanArr.push(1)
        data.spanArr2.push(1)
        data.spanArr3.push(1)
      } else {
        // 判断当前元素与上一个元素是否相同
        if (element.workName === value[i - 1].workName) {
          data.spanArr[data.pos] += 1
          data.spanArr.push(0)
        } else {
          data.spanArr.push(1)
          data.pos = i
        }

        // 判断当前元素与上一个元素是否相同
        if (value[i].detailType === value[i - 1].detailType) {
          data.spanArr2[data.pos2] += 1
          data.spanArr2.push(0)
        } else {
          data.spanArr2.push(1)
          data.pos2 = i
        }

        // 判断当前元素与上一个元素是否相同(审核人)
        if (value[i].typename === value[i - 1].typename) {
          data.spanArr3[data.pos3] += 1
          data.spanArr3.push(0)
        } else {
          data.spanArr3.push(1)
          data.pos3 = i
        }
      }
    }
  }

  function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
    // 合并工种
    if (columnIndex === 0 || columnIndex === 1) {
      const _row = data.spanArr[rowIndex]
      const _col = _row > 0 ? 1 : 0
      return {
        rowspan: _row,
        colspan: _col,
      }
    }

    // 合并二级分类
    if (columnIndex === 2) {
      const _row = data.spanArr2[rowIndex]
      const _col = _row > 0 ? 1 : 0
      return {
        rowspan: _row,
        colspan: _col,
      }
    }

    // 合并审核人
    if (column.property === 'clerkId') {
      const _row = data.spanArr3[rowIndex]
      const _col = _row > 0 ? 1 : 0
      return {
        rowspan: _row,
        colspan: _col,
      }
    }
  }

  function indexFormat(index) {
    let i = 0
    const formatArr = data.spanArr.map((v) => {
      if (v > 0) i++
      return v > 0 ? i : 0
    })
    return index === data.tableData.length - 1 ? '合计' : formatArr[index]
  }

  return {
    data,

    getList,
    onAdd,
    onEdit,
    onSubmit,
    onFinalPass,
    onFinalReject,
    onFinalReserve,
    handleProjectManagerSubmit,
    handleAdminManagerSubmit,
    onClerkPass,
    onClerkReject,
    onClerkReserve,
    handleRejectSubmit,
    handleInlineRejectSubmit,
    addStepOne,
    onNextAdd,
    onSubmitAdd,
    showReceiveHistoryDetail,
    isEnable,
    isInnerEnable,
    setMergeList,
    objectSpanMethod,
    indexFormat,
  }
}

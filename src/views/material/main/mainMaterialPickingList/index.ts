import useMaterialStore from '@/views/material/store'
import {
  mainCarryClerkAudit,
  mainCarryClerkList,
  mainCarryEditMainCarry,
  mainCarryEditMainCarryEcho,
  mainCarryList,
  mainCarryManagerList,
  mainCarrySaveMainCarry,
  mainCarrySubmit,
} from '@/api/renovation'
import { successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { isLoading as loading } from '@/utils/http'

export default function () {
  const {
    globalData: { dealId, dealCode, type },
    state: storeState,
    SET_MAIN_PICKING_DATA,
  } = useMaterialStore()
  /**
   * state
   */
  const state = reactive<Partial<any>>({
    tableData: [],
    maxHeight: 400,
    updateCode: '',
    list: [],
    supplierFlag: false,
    carryButton: false, // 是否显示新增按钮
    clerkList: [], // 文员集合
    managerList: [], // 行政经理审核人集合
    dialog: {
      visible: false,
      details: {}, // 给弹窗传递的数据对象
      finalDetails: {
        finalTableData: [], // 最终选择 (新增的第二个弹窗展示的数据)
        dialogType: 0, // 0新增 1修改
        currentRow: {},
      }, // 共享数据
      type: '', // 类型 1新增第一页 2新增品相页 3新增第二页 4 提交弹窗
    },
    // 超品相样式
    rowStyle({ row }) {
      if (row.exceedBudgetFlag === 1) {
        return 'budget-active'
      }
      return ''
    },
    // 样式
    colStyle({ row, column, rowIndex }) {
      let data = {}
      if (['thisTimeAmount', 'receivingAmount'].includes(column.property)) {
        data = {
          backgroundColor: '#EAFFF3',
          color: '#1F2329',
        }
      }
      if (['extractedAmount'].includes(column.property)) {
        data = {
          backgroundColor: '#EAF1FF',
          color: '#1F2329',
        }
      }
      if (['budgetAmount', 'waitReceivingNum'].includes(column.property)) {
        data = {
          backgroundColor: '#FFEAEA',
          color: '#1F2329',
        }
      }
      return data
    },
    checkStatusEnum: [
      { code: '0', label: '保存' },
      { code: '1', label: '提交待文员审核' },
      { code: '2', label: '文员审核通过' },
      { code: '3', label: '文员驳回' },
      { code: '4', label: '文员通过待行政经理审核' },
      { code: '5', label: '行政经理通过' },
      { code: '6', label: '行政经理驳回' },
      { code: '7', label: '文员反审核' },
      { code: '8', label: '行政经理反审核' },
      { code: '9', label: '作废' },
    ],
    checkOptions: {
      '0': 'success',
      '1': 'primary',
      '2': 'success',
      '3': 'danger',
      '4': 'primary',
      '5': 'success',
      '6': 'danger',
      '7': 'warning',
      '8': 'warning',
      '9': 'danger',
    },
  })

  // 查询新政经理枚举
  async function getManagerList() {
    const res = await mainCarryManagerList({})
    if (res.code === 200) {
      state.managerList = res.data
      return
    }
  }
  // 查询文员枚举
  async function getClerkList() {
    const res: any = await mainCarryClerkList({
      dealId,
      dealCode,
    })
    if (res.code === 200) {
      state.clerkList = res.data
      return
    }
  }
  // list
  async function getList() {
    const res = await mainCarryList({
      dealId,
      dealCode,
      type,
    })
    if (res.code === 200) {
      state.list = (res.data.carryVOList || []).reverse()
      state.carryButton = res.data.carryButton
      state.supplierFlag = res.data.supplierFlag
    }
  }
  function dialogChange({ visible = false, type, details }: any = { visible: false }) {
    state.dialog.visible = visible
    state.dialog.type = type
    state.dialog.details = details
  }
  // 关闭弹窗
  function onClose() {
    state.dialog = state.$options.data().dialog
    dialogChange()
  }
  // 从新增第一页/新增品相页 进入新增第二个页面
  function toSecondAdd() {
    dialogChange({ visible: true, type: 2 })
  }
  // 从新增第二页 进入新增第一个页面
  function toAdd() {
    dialogChange({ visible: true, type: 1 })
  }
  // 从新增第二页 进入新增品相页
  function toAddGoods() {
    dialogChange({ visible: true, type: 3 })
  }
  // 跳转之前 更新已选的物料
  function saveMaterial(data) {
    const prev = state.dialog.finalDetails.finalTableData
    const newData = data.filter((ele) => prev.findIndex((e) => e.materialsCode === ele.materialsCode) === -1)
    state.dialog.finalDetails.finalTableData = prev.concat(newData)
  }
  // 保存
  async function onSave(data) {
    if (loading) {
      return
    }
    let request
    const formData: Partial<any> = {
      decorationMainCarryDetailVOs: data,
      dealType: type,
      dealId,
      dealCode,
    }
    if (state.dialog.finalDetails.dialogType === 0) {
      request = mainCarrySaveMainCarry
    }
    if (state.dialog.finalDetails.dialogType === 1) {
      request = mainCarryEditMainCarry
      formData.carryCode = state.updateCode
    }
    const res = await request(formData)
    if (res.code === 200) {
      successMessage('操作成功')
      await getList()
      onClose()
    }
  }
  // 点击修改
  async function onUpdateClick(data) {
    state.updateCode = data.code
    const res = await mainCarryEditMainCarryEcho({ carryCode: data.code })
    if (res.code === 200) {
      // state.saveMaterial(res.data.carryDetailVOList)
      const rows = res.data.carryDetailVOList || []
      const obj = {
        budgetDetailId: [],
        materialsCode: [],
      }
      rows.forEach((e) => {
        if (e.isItemBudget === 1) {
          obj.materialsCode.push(e)
        } else {
          obj.budgetDetailId.push(e)
        }
      })
      for (const key in obj) {
        SET_MAIN_PICKING_DATA({
          key,
          value: obj[key],
        })
      }
      state.dialog.finalDetails.dialogType = 1
      dialogChange({ visible: true, type: 2 })
    }
  }
  // 删除物料
  function onDelete(data) {
    data.forEach((ele) => {
      const index = state.dialog.finalDetails.finalTableData.findIndex((e) => e.materialsCode === ele.materialsCode)
      if (index !== -1) {
        ele.thisTimeAmount = state.dialog.finalDetails.finalTableData[index].thisTimeAmount
        state.dialog.finalDetails.finalTableData.splice(index, 1)
      }
    })
  }
  // 打开提交弹窗
  function submitClick(data) {
    state.dialog.finalDetails.currentRow = data
    dialogChange({
      visible: true,
      type: 4,
      details: { clerkList: state.clerkList },
    })
  }
  // 提交操作
  async function onSubmit(data) {
    const res = await mainCarrySubmit({
      clerkCheckId: data,
      code: state.dialog.finalDetails.currentRow.code,
    })
    if (res.code === 200) {
      successMessage('提交成功')
      state.onClose()
      getList()
    }
  }

  // 点击文员审核
  function onClerkCheckClick(flag, data) {
    // 超预算 打开 选择行政经理弹窗
    if (data.exceedBudgetFlag && flag && flag !== '驳回') {
      state.dialog.finalDetails.currentRow = data
      dialogChange({
        visible: true,
        type: 5,
        details: { managerList: state.managerList, flag },
      })
      return
    }
    ElMessageBox.confirm('确定要继续该操作吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const formData = {
          carryCode: data.code,
          dealCode,
          dealType: type,
          checkStatus: flag ? 2 : 7,
          dealId,
        }
        if (flag === '驳回') {
          formData.checkStatus = 3
        }

        const res = await mainCarryClerkAudit(formData)
        if (res.code === 200) {
          successMessage('操作成功')
          onClose()
          getList()
        }
      })
      .catch(() => ({}))
  }
  // 文员审核
  async function onClerkCheck(data) {
    const formData = {
      carryCode: data.code,
      dealCode: data.dealCode,
      dealType: type,
      dealId,
      managerId: data.managerCheckId,
      checkStatus: data.flag ? 2 : 3,
    }

    const res = await mainCarryClerkAudit(formData)
    if (res.code === 200) {
      successMessage('操作成功')
      onClose()
      getList()
    }
  }
  // 整单作废
  function onDelAll(data) {
    ElMessageBox.confirm('确定要整单作废吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const formData = {
          carryCode: data.code,
          dealCode: data.dealCode,
          dealType: type,
          dealId,
          checkStatus: 9,
        }

        const res = await mainCarryClerkAudit(formData)
        if (res.code === 200) {
          successMessage('整单作废成功')
          onClose()
          getList()
        }
      })
      .catch(() => ({}))
  }
  // 行政经理审核、驳回，反审核
  function onManagerCheck(flag, data) {
    ElMessageBox.confirm('继续吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const formData = {
          carryCode: data.code,
          dealCode: data.dealCode,
          dealType: type,
          dealId,

          checkStatus: flag ? 5 : 8,
        }
        if (flag === '驳回') {
          formData.checkStatus = 6
        }

        const res = await mainCarryClerkAudit(formData)
        if (res.code === 200) {
          successMessage('操作成功')
          onClose()
          getList()
        }
      })
      .catch(() => ({}))
  }
  /**
   * created
   */
  const init = () => {
    getManagerList()
    getClerkList()
    getList()
  }

  return {
    state,

    init,
    getManagerList,
    getClerkList,
    getList,
    dialogChange,
    onClose,
    toSecondAdd,
    toAdd,
    toAddGoods,
    saveMaterial,
    onSave,
    onUpdateClick,
    onDelete,
    submitClick,
    onSubmit,
    onClerkCheckClick,
    onClerkCheck,
    onDelAll,
    onManagerCheck,
  }
}

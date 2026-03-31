import useMaterialStore from '@/views/material/store'
import { showBtnHandler as showBtnHand } from '@/views/material/hooks'
import { successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import {
  mainBudgetingAddMaterials,
  mainBudgetingAuditOperation,
  mainBudgetingGetDetailList,
  mainBudgetingGetMaterialsSelect,
  mainBudgetingGetPresentData,
  mainBudgetingSearchCondition,
} from '@/api/renovation'
import useJump from '@/hook/useJump'
export default function ({ onClose, dialogChange }) {
  const { jumpMainHistory } = useJump()
  const {
    globalData: { dealCode, dealId, type },
    state: storeState,
    // eslint-disable-next-line camelcase
    SET_MAIN_BUDGET_DATA,
  } = useMaterialStore()
  const {
    // eslint-disable-next-line camelcase
    mainBudget_Data,
    allData,
  } = storeState

  const state = reactive({
    showCommitDialog: false,
    pos: 0,
    type: '',
    editTitle: '操作',
    auditType: -1,
    auditCondition: 0,
    tableMaxHeight: 0,
    tableHeight: 350,
    tableData: [],
    auditId: '',
    auditName: '',
    code: '',
    auditRemark: '',
    shopManagerName: '',
    budgeterName: '',
    budgeterRemark: '',
    stylistName: '',
    createTime: null,
    address: '',
    buttonType: '',
    total: 0,
    dialogType: 0,
    commitVisible: false,
    isGetHeight: false,
    showAddDialog: {
      value: false,
    },
    showAddDialog2: {
      value: false,
    },
    enums: {
      secondPullDownList: [],
      areaPullDownList: [],
    },
    userJobRoles: {} as any,
    commitForm: {
      subordinateId: '',
      administrationId: '',
      remark: '',
    },
    loading: false,
    dialogLoading: false,
    typename: '',
    typeOptions: {
      0: 'primary',
      1: 'primary',
      2: 'success',
      3: 'danger',
      4: 'success',
      5: 'danger',
      6: 'success',
      7: 'danger',
    },
    spanArr: [], // 用于存放每一行记录的合并数
  })

  // 历史单据
  function openHistoryBill() {
    jumpMainHistory()
  }
  /**
   * @desc 合并方法2
   * @param data
   */
  function getSpanArr(data) {
    // data就是我们从后台拿到的数据
    for (let i = 0; i < data.length; i++) {
      if (i === 0) {
        state.spanArr.push(1)
        state.pos = 0
      } else {
        // 判断当前元素与上一个元素是否相同
        if (data[i].functionalArea === data[i - 1].functionalArea) {
          state.spanArr[state.pos] += 1
          state.spanArr.push(0)
        } else {
          state.spanArr.push(1)
          state.pos = i
        }
      }
    }
  }
  /**
   * @desc 合并方法
   * @param row
   * @param column
   * @param rowIndex
   * @param columnIndex
   * @returns {{colspan: (number), rowspan: *}}
   */
  function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
    if (columnIndex === 0) {
      const _row = state.spanArr[rowIndex]
      const _col = _row > 0 ? 1 : 0
      return {
        // [0,0] 表示这一行不显示， [2,1]表示行的合并数
        rowspan: _row,
        colspan: _col,
      }
    }
  }
  /**
   * @desc 关闭操作弹窗
   */
  function closeCommitDialog() {
    state.commitVisible = false
    state.commitForm = {
      subordinateId: '',
      administrationId: '',
      remark: '',
    }
  }
  /**
   * @desc 按钮权限
   */
  function showBtnHandler(number) {
    return showBtnHand(number, state.buttonType)
  }
  /**
   * 获取明细列表
   */
  function getList() {
    const query: any = {
      dealId,
      dealCode,
      type,
    }
    mainBudgetingGetPresentData(query).then((res: any) => {
      if (res.code === 200) {
        res = res.data
        state.auditCondition = res.auditCondition
        state.auditId = res.auditId
        state.auditName = res.auditName
        state.auditRemark = res.auditRemark
        state.budgeterRemark = res.budgeterRemark
        state.buttonType = res.buttonType
        state.createTime = res.createTime
        state.stylistName = res.stylistName
        state.budgeterName = res.budgeterName
        state.shopManagerName = res.shopManagerName
        state.code = res.code
        state.address = res.address
        state.total = res.total
        state.typename = res.typename
        state.tableData = res.dmbdList || []

        state.pos = '' as any
        state.spanArr = []
        getSpanArr(state.tableData)
      }
    })
  }

  /**
   * @desc 保存/修改主料
   */
  function submit() {
    const data = Object.values(mainBudget_Data).flat()

    mainBudgetingAddMaterials({
      dealCode,
      type,
      dealId,
      dmbdList: data,
      auditCondition: state.auditCondition,
    })
      .then((res: any) => {
        if (res.code === 200) {
          state.showCommitDialog = false
          onClose()
          successMessage('保存成功')
          getList()
        }
      })
      .catch(() => ({}))
  }
  // 通过
  function onPass() {
    if ([1, 3].includes(state.auditCondition)) {
      state.auditType = 1
      edit()
    } else {
      state.commitVisible = true
      state.auditType = 1
    }
  }
  /**
   * @desc 提交 通过
   */
  function edit() {
    const query: any = {
      auditType: state.auditType,
      dealCode,
      dealId,
      type: type || 2,
      remark: state.commitForm.remark,
    }
    let subordinate
    // 选择预算员
    const chooseBudgetClerk = () => {
      query.subordinateId = state.commitForm.subordinateId
      subordinate = state.userJobRoles.budgeterList.find((ele) => ele.userId === state.commitForm.subordinateId)
      if (subordinate) {
        query.subordinateName = subordinate.userName
      }
    }
    // 选择行政经理
    const chooseAdministrationId = () => {
      query.subordinateId = state.commitForm.administrationId
      subordinate = state.userJobRoles.administrationList.find(
        (ele) => ele.userId === state.commitForm.administrationId
      )
      if (subordinate) {
        query.subordinateName = subordinate.userName
      }
    }
    // 提交 选择预算员
    if (state.auditType === 0) {
      chooseBudgetClerk()
    }
    // 审核通过
    if (state.auditType === 1) {
      // 预算员审核 需要选择预算员
      if (state.auditCondition === 1) {
        chooseBudgetClerk()
      }
      // 2:预算员通过 7:行政经理驳回 选择行政经理
      if (state.auditCondition === 2 || state.auditCondition === 7) {
        chooseAdministrationId()
      }
    }

    mainBudgetingAuditOperation(query).then((res: any) => {
      if (res.code === 200) {
        nextTick(() => {
          getList()
        })
        successMessage('提交成功')
        state.commitVisible = false
      }
    })
  }
  /**
   * @desc 修改
   */
  function updateClick() {
    state.dialogType = 1
    dialogChange({ visible: true, type: 1 })
    const obj = {}
    state.tableData.forEach((data) => {
      if (!obj[data.functionalArea]) {
        obj[data.functionalArea] = []
      }
      obj[data.functionalArea].push(data)
    })
    SET_MAIN_BUDGET_DATA('clear')
    for (const key in obj) {
      SET_MAIN_BUDGET_DATA({
        key,
        value: obj[key],
      })
    }
  }
  /**
   * @desc 单据作废 反审核 驳回
   */
  function checkBill(type1) {
    const query: any = {
      dealCode,
      dealId,
      type: type || 2,
    }
    if (type1 === '删除') {
      query.auditType = 4
      ElMessageBox.confirm('是否删除本单据', {
        type: 'warning',
        confirmButtonText: '确认',
        cancelButtonText: '取消',
      })
        .then(() => {
          mainBudgetingAuditOperation(query).then((res: any) => {
            if (res.code === 200) {
              getList()
              successMessage('删除成功')
              state.commitVisible = false
            }
          })
        })
        .catch(() => ({}))
    }
    if (type1 === '驳回') {
      query.auditType = 2
      ElMessageBox.confirm('是否驳回本单据', {
        type: 'warning',
        confirmButtonText: '确认',
        cancelButtonText: '取消',
      })
        .then(() => {
          mainBudgetingAuditOperation(query).then((res: any) => {
            if (res.code === 200) {
              getList()
              successMessage('驳回成功')
              state.commitVisible = false
            }
          })
        })
        .catch(() => ({}))
    }
    if (type1 === '反审核') {
      query.auditType = 3
      ElMessageBox.confirm('是否反审核本单据', {
        type: 'warning',
        confirmButtonText: '确认',
        cancelButtonText: '取消',
      })
        .then(() => {
          mainBudgetingAuditOperation(query).then((res: any) => {
            if (res.code === 200) {
              getList()
              successMessage('反审核成功')
              state.commitVisible = false
            }
          })
        })
        .catch(() => ({}))
    }
  }

  /**
   * @desc 获取主材预算单列表
   */
  function setMainMaterialData(query) {
    mainBudgetingGetPresentData(query).then((res: any) => {
      if (res.code === 200) {
        state.tableData = res.data.dmbdList || []
      }
    })
  }
  /**
   * @desc 获取物料库主材两级下拉
   */
  function setMainMaterialMenus() {
    mainBudgetingSearchCondition().then((res: any) => {
      if (res.code === 200) {
        // console.log('获取功能区域下拉数据', res)
        state.enums.areaPullDownList = res.data.areaList || []
      }
    })
  }

  /**
   * @desc 获取功能区域下拉数据
   */
  function setPullDownList() {
    mainBudgetingGetMaterialsSelect().then((res: any) => {
      if (res.code === 200) {
        state.enums.secondPullDownList = res.data
      }
    })
  }
  /**
   * @desc 获取第四级数据列表
   */
  function setMainMaterialDetailList(data = {}) {
    // 请求参数
    mainBudgetingGetDetailList(data).then((res: any) => {
      if (res.code === 200) {
        state.tableData = res.data.records || []
        state.total = res.data.total
      }
    })
  }

  return {
    state,
    ...toRefs(state),
    dealCode,
    dealId,
    type,
    allData,

    openHistoryBill,
    getSpanArr,
    objectSpanMethod,
    closeCommitDialog,
    showBtnHandler,
    getList,
    setMainMaterialMenus,
    setPullDownList,
    submit,
    onPass,
    edit,
    updateClick,
    checkBill,
    setMainMaterialData,
    setMainMaterialDetailList,
  }
}

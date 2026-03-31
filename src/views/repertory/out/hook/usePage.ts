/**
 * @Path src\views\repertory\out\hook\usePage.ts
 * @Description
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-28  11:03
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-28  11:03
 */
import moment from 'moment/moment'
import * as api from '@/api/inAndOutManagement'
import { errorMessage, successMessage } from '@/utils/message'
import { generateUUID } from '@/views/material/hooks'
import { ElMessageBox } from 'element-plus'
import { deepClone } from '@hz_org/utils'
import useLocation from '@/hook/useLocation'

const outStoreStatus = {
  1: '领用',
  2: '盈亏',
  3: '报损',
  4: '赠送',
  5: '现金',
  6: '变现',
  7: '摊销',
}
const initData = () => ({
  canSave: true,
  clearFlag: true, // deptSearch component reset
  currentDay: moment().format('YYYY-MM-DD'),
  outNumber: '', // 出库编码(出库编号)
  depDict: {} as any, // 系统部门
  departmentOptions: '',
  departmentId: '',
  outType: '', // 出库类型
  bookkeeper: '',
  createByName: '',
  outTypeOpitions: [],
  purchase: '',
  checkStatus: 1, // 1：待审核 2：已审核 3：作废
  tableData: [],
  goodsList: [], // 物料信息
  storeOptions: '', // 仓库dict
  currentStoreId: '', // 当前出库单id
  currentPage: 1,
  currentSize: 1,
  currentTotal: 0,
  currentDetailPage: 1,
  currentDetailSize: 3000, // 去除分页
  currentDetailTotal: 0,
  checkedRow: [],
  checkUserName: '',
  checkDate: '',
  keepAccounts: '', // 记账时间
  createBy: '',
  hasNextPage: false, // 是否存在下一单（下一单是否空单）
  // downlaodPath: `${process.env.VUE_APP_BASE_API}/excel/ChuKu.xlsx`,
  needNewEmptyData: true, // 查询明细默认新增一条数据
  audioSrc: '',
  selectVisible: false,
  outPrintDialog: false,
  dialogData: {},
  houseAddress: '',
  contractCode: '',
  butPcPerm: [],
  enums: [],
  hrefOutCode: '', // 通过出库单序时簿跳转到该页面
  searchForm: {
    deptIdList: [],
    userIdList: [],
  },
  version: '',
  listQuery: {
    outUserId: '',
    deptId: '',
  },
})
export const usePage = (uploadInput, userInfo) => {
  const data = reactive(initData())
  /**
   * @desc 获取数据
   */
  async function getStoreList(outCode?, flag?) {
    // 列表包含详情 数据 格式[{detail:[...{}]}]
    const res = await api.getOutStoreList({
      current: data.currentPage,
      size: 1,
      outCode: (data.currentPage === 1 && outCode) || flag ? outCode : '',
      createBy: data.searchForm.userIdList?.length
        ? data.searchForm.userIdList[data.searchForm.userIdList.length - 1]
        : null,
      deptId: data.searchForm.deptIdList?.length
        ? data.searchForm.deptIdList[data.searchForm.deptIdList.length - 1]
        : null,
    })
    console.log(data.searchForm)
    // 给最外层的data赋值
    const resData = res.data[0] || {}

    data.currentStoreId = resData['id']
    data.depDict.deptName = resData.deptName
    data.depDict.deptId = resData.deptId
    data.outType = resData.outType
    data.checkUserName = resData.checkUserName
    data.checkDate = resData.checkDate
    data.keepAccounts = resData.keepAccounts
    data.createBy = resData.createBy
    data.currentDay = resData.outDate
    data.version = resData.version
    data.bookkeeper = resData.bookkeeper
    data.createByName = resData.createByName
    data.deptId = resData.deptId
    data.deptName = resData.deptName
    data.contractCode = resData.contractCode
    data.butPcPerm = resData.butPcPerm || []

    data.tableData = res.data[0]?.detail || []
    data.currentTotal = res.total
    const detailList = resData.detail || []
    const currentRecord = (detailList || [])[0]
    data.checkStatus = currentRecord?.checkStatus || 1
    if (data.deptId) {
      const response = await api.storeLeasingAmortizationGetContractCodeAndAddress(data.deptId)
      data.enums = response.data
    }
    if (!resData.outCode) {
      initOutNumber() // 出库编号
    } else {
      data.outNumber = resData.outCode
    }

    // 新增的时候使用自己的部门id 初始化使用领料部门id
    // const response = await api.storeLeasingAmortizationGetContractCodeAndAddress({
    //   depId: flag || resData.collection.length === 0 ? userInfo.departmentId : currentRecord.outDeptId,
    // })
    // data.enums = response.data || []
    // data.contractCode = (data.enums.find((ele) => ele.houseAddress === currentRecord.houseAddress) || {}).contractCode
    // 新出库单:增加出库编号
    // if ((resData.collection || []).length === 0) {
    //   initOutNumber()
    //   initOutDeptName()
    // }

    // 存在出库单, 初始化出库单明细数据
    // if (currentRecord['id']) {
    //
    //
    //   getStoreDetails()
    // } else {
    //   // 查询时不需要新增一行数据
    //   if (data.listQuery.outUserId || data.listQuery.deptId) {
    //     data.tableData = []
    //     return
    //   }
    //   if (data.needNewEmptyData) addNewEmptyLine()
    // }
  }

  function initialize(flag = false) {
    data.outTypeOpitions = Object.keys(outStoreStatus).map((v) => ({
      label: outStoreStatus[v],
      value: +v,
    }))
    initStoreOption() // 仓库枚举
    initGoodsList()
    if (!flag) {
      getStoreList(useLocation().params.outCode)
    }
  }

  // todo 1
  async function initOutNumber() {
    const response = await api.queryOutNumber()
    data.outNumber = response.data || ''
  }
  // todo 1
  async function initStoreOption() {
    const response = await api.requesStoreHouseType()
    data.storeOptions = (response.data || []).map((item) => ({
      value: item.id,
      label: item.houseName,
    }))
  }
  // todo 1
  function initGoodsList() {
    api.getGoodsList().then((res) => {
      data.goodsList = res.data || []
    })
  }
  // function initOutDeptName() {
  //   const { userRealName = '', departmentId = '', department = '', depParentId = '', parentDepartment = '' } = userInfo
  //   data.depDict.deptName = `${parentDepartment} ${department}`
  //   data.createBy = userRealName
  // }
  /**
   * @desc 切换上一单
   */
  function onPrev() {
    const { checkStatus } = data
    // 处于待审核状态，切换上一单按钮，给与提示信息
    if (checkStatus === 1) {
      ElMessageBox.confirm('该操作将丢失本单修改数据，是否继续执行', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        data.currentPage--
        nextTick(() => {
          getStoreList()
        })
      })
    } else {
      data.currentPage--
      nextTick(() => {
        getStoreList()
      })
    }
  }
  /**
   * @desc 切换下一单
   */
  function onNext() {
    data.currentPage++
    data.currentDetailPage = 1
    nextTick(() => {
      getStoreList()
    })
  }

  //============

  function getStoreDetails() {
    const { currentStoreId, currentDetailPage, currentDetailSize } = data
    api
      .getOutStoreDetails({
        outId: currentStoreId,
        current: currentDetailPage,
        size: currentDetailSize,
      })
      .then((res) => {
        const { total, collection = [] } = res.data || {}
        data.currentDetailTotal = total
        data.tableData = collection.map((v) => ({
          ...v,
          amortizationStatus: v.amortizationStatus || 1,
        }))
        // 查询时不需要新增一行数据
        if (data.listQuery.outUserId || data.listQuery.deptId) {
          return
        }
        if (data.needNewEmptyData) addNewEmptyLine()
      })
  }

  function addressChange(d) {
    data.houseAddress = (data.enums.find((e) => e.contractCode === d) || {}).houseAddress
  }

  function addNewEmptyLine() {
    nextTick(() => {
      data.tableData.push({
        uuid: generateUUID(),
        amortizationStatus: '',
        id: '', // 明细id
        batchNo: '', // 批号
        goodsId: '', // 物料id
        goodsCode: '', // 物料代码
        goodsAbbr: '', // 物料名称
        goodsModel: '', // 规格型号
        houseId: '', // 仓库id
        houseName: '', // 仓库名称
        goodsUnitName: '', // 计量单位
        number: 0, // 数量
        immediateNumber: 0, // 最大库存数量
        priceAmount: '', // 价格
        amount: '', // 金额
        remark: '', // 备注
        showGoodsAbbr: false, // 是否展示物料名称（下拉筛选使用）
      })
    })
  }

  function uploadExcelData(file) {
    const uploadFile = file.target.files[0]
    if (uploadFile) {
      const formData = new FormData()
      formData.append('file', uploadFile)
      this.fileUpload
        .post(api.importOutPeriodExcelUrl, formData, {
          // baseURL: process.env.VUE_APP_BASE_API,
        })
        .then((res) => {
          successMessage('导入成功')
          const resData = res.data || {}
          const details = resData.details || []
          data.tableData = details
          addNewEmptyLine()
          uploadInput.value.value = ''
        })
        .catch(() => {
          uploadInput.value.value = ''
        })
    }
  }

  function onSelectionChange(row) {
    data.checkedRow = row
  }

  function validateGoodsNumber(row) {
    if (row.number > row.immediateNumber) {
      row.number = row.immediateNumber
    }
  }

  async function onInputChange(index, row = {} as any) {
    const tableData: any = deepClone(data.tableData)
    const isRepeat = tableData.filter((v) => v.goodsCode === row.goodsCode).length > 1

    // 物料代码不能重复
    if (isRepeat) {
      ;(<any>tableData).splice(-1)(<any>data).tableData = tableData
      errorMessage('物料代码不能重复')
      addNewEmptyLine()
      return false
    }

    await api.getGoodsByCode({ goodsCode: (row as any).goodsCode }).then((res) => {
      const resData = res.data || {}
      if (!resData.goodsCode) {
        errorMessage('此物料代码暂无数据')
        return
      }

      const tableData = deepClone(data.tableData)
      const convertData = {
        ...resData,
        uuid: row.uuid, // 删除时校验是服务端删除还是客户端删除
        number: 0,
        priceAmount: '', // 价格
        amount: '', // 金额
        remark: '', // 备注
      }
      Object.assign(tableData[index], convertData)
      // tableData[index] = convertData
      data.tableData = tableData as any
      // 点击Enter键&&不存在空数据时，表格自动新增一行
      console.info(
        '🚀 ~ file:usePage method: line:326 -----',
        data.tableData,
        data.tableData.every((v) => !v.goodsCode)
      )
      if (data.tableData.every((v) => v.goodsCode)) {
        addNewEmptyLine()
      }
    })
  }

  // function pageChange(val) {
  //   // data.currentDetailPage = val._currentPage
  //   // data.currentDetailSize = val._pageSize
  //   const { checkStatus } = data
  //   // 已审核、作废状态 点击下一页不能编辑
  //   if ([2, 3].includes(checkStatus)) {
  //     getStoreDetails()
  //   } else {
  //     // 点击下一页时，提示是否保存数据，保存的话执行更新接口,取消时正常跳转分页
  //     ElMessageBox.confirm('是否保存当前页数据', {
  //       confirmButtonText: '保存',
  //       cancelButtonText: '取消',
  //       type: 'warning',
  //     })
  //       .then(() => {
  //         onSave()
  //       })
  //       .catch(() => {
  //         getStoreDetails()
  //       })
  //   }
  // }
  /**
   * @desc 选择物料代码触发 更新data数据 (主要用于回显)
   * @param visible
   * @param index
   * @param row
   */
  function onSelectVisible(visible, index, row) {
    // const tableData = deepClone(data.tableData)
    data.tableData[index] = {
      ...row,
      showGoodsAbbr: visible,
    }
    // data.tableData = tableData as any
  }
  return {
    data,
    onSelectVisible,
    initialize,
    getStoreList,
    getStoreDetails,
    initOutNumber,
    initStoreOption,
    initGoodsList,
    // initOutDeptName,
    addressChange,
    addNewEmptyLine,
    uploadExcelData,
    onSelectionChange,
    validateGoodsNumber,
    onInputChange,
    onPrev,
    onNext,
  }
}

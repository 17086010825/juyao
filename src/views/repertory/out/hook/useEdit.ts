/**
 * @Path src\views\repertory\out\hook\useEdit.ts
 * @Description 操作
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-28  11:06
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-28  11:06
 */
import { ElMessageBox } from 'element-plus'
import * as api from '@/api/inAndOutManagement'
import { errorMessage, successMessage } from '@/utils/message'
import { deepClone } from '@hz_org/utils'
import moment from 'moment'
import { useUserStore } from '@/store/modules/user'
import { storeToRefs } from 'pinia'
import { loginUserInfo } from '@/api/user'

const initData = () => ({
  canSave: true,
  clearFlag: true, // deptSearch component reset
  currentDay: moment().format('YYYY-MM-DD'),
  outNumber: '', // 出库编码(出库编号)
  depDict: {} as any, // 系统部门
  departmentOptions: '',
  departmentId: '',
  outType: '', // 出库类型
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
export const useEdit = (data: any, getStoreList, initOutNumber) => {
  function validateParams(params: any = {}) {
    let message = ''
    if (!params.outType) message = '请选择出库类型！'
    if (!params.deptId) message = '请选择领料部门！'
    if (message !== '') {
      errorMessage(message)
      message = '   '
      return false
    } else {
      return true
    }
  }
  function onSave() {
    const { currentStoreId, outNumber, depDict, outType, tableData, version } = data
    const detail = tableData
      .filter((item) => item.goodsCode)
      .map((item) => ({
        amortizationStatus: item.amortizationStatus,
        id: item.id,
        amount: Number(item.amount || 0),
        batchNo: item.batchNo,
        goodsCode: item.goodsCode,
        goodsId: item.goodsId,
        houseId: item.houseId,
        number: item.number,
        priceAmount: item.price || 0,
        remark: item.remark,
      }))
    console.info('🚀 ~ file:useEdit method:onSave line:78 -----', tableData, detail)
    const params = {
      version,
      detail,
      id: currentStoreId, // 列表id
      outCode: outNumber,
      // outDeptId: depDict.deptIdList ? depDict.deptIdList[depDict.deptIdList.length - 1] : '',
      deptId: depDict.deptId || '',
      deptName: depDict.deptName || '',
      outType,
    }

    // 未选择部门和类型未通过
    if (!validateParams(params)) return

    if (!currentStoreId) {
      saveStore(params)
    } else {
      updateStore(params)
    }
  }

  function onEdit(addNewEmptyLine) {
    data.canSave = false
    // 点击修改时，若存在筛选数据怎自动增加一行空数据
    addNewEmptyLine()
    // if ((data.listQuery.outUserId || data.listQuery.deptId) && data.needNewEmptyData) {
    // }
  }
  function onReset() {
    data.clearFlag = true
    nextTick(() => {
      data.clearFlag = false
    })
    data.currentPage = 1
    data.currentSize = 1
    data.listQuery = initData().listQuery
    data.searchForm = initData().searchForm
  }

  function resetFun() {
    data.clearFlag = true
    nextTick(() => {
      data.clearFlag = false
    })
  }

  function onDelete() {
    if (!data.checkedRow.length) {
      return errorMessage('请选择要删除的数据！')
    }
    const ids = data.checkedRow.map((i) => i.id).filter(Boolean)
    const query = data.checkedRow.map((i) => ({
      id: i.id,
      version: i.version,
    }))

    // 删除场景：1.都是服务端数据(id不为空) 2.都是新增数据(id都是空) 3.服务端数据+新增数据

    // 场景1: 都是服务端数据(先保存 + 删除)
    if (ids.length === data.checkedRow.length) {
      ElMessageBox.confirm('是否确认删除该数据?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(async () => {
        await onSave()
        const { currentDetailPage } = data

        api.deleteOutStore(query).then((res) => {
          successMessage('删除成功')
          // 删除记录时，根据返回数据停留在当前页
          if (currentDetailPage > 1) {
            data.currentDetailPage--
          }
          getStoreList()
        })
      })
      return
    }

    // 场景2:都是新增数据(直接客户端删除)
    if (ids.length === 0) {
      const deleteIndexArr = data.checkedRow.map((v) => v.uuid)
      data.tableData = data.tableData.filter((v) => !deleteIndexArr.includes(v.uuid))
      successMessage('删除成功!')
      return
    }
    // 场景3：服务端数据+新增数据(先删除客户端数据，调用保存接口，删除服务端数据)
    if (ids.length !== data.checkedRow.length) {
      // 有服务端走接口删除
      if (ids.length > 0) {
        ElMessageBox.confirm('是否确认删除该数据?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(async () => {
          // 1.先删除客户端数据
          const deleteIndexArr = data.checkedRow.map((v) => v.uuid).filter(Boolean)
          if (deleteIndexArr.length > 0) {
            data.tableData = data.tableData.filter((v) => !deleteIndexArr.includes(v.uuid))
          }

          // 2.调用保存接口
          await onSave()

          // 3.删除服务端数据
          const { currentDetailPage } = data
          api.deleteOutStore(ids).then((res) => {
            successMessage('删除成功')

            // 删除记录时，根据返回数据停留在当前页
            if (currentDetailPage > 1) {
              data.currentDetailPage--
            }
            getStoreList()
          })
        })
      }
    }
  }

  function onApprove() {
    api.approveOutStore({ id: data.currentStoreId, version: data.version }).then((res) => {
      successMessage('操作成功')
      console.log(data.outNumber)
      getStoreList(data.outNumber, true)
    })
  }

  function onAdverse() {
    api.adverseOutStore({ id: data.currentStoreId, version: data.version }).then((res) => {
      successMessage('操作成功')
      getStoreList(data.outNumber, true)
    })
  }

  function onInvalid() {
    api.invalidOutStore({ id: data.currentStoreId, version: data.version }).then((res) => {
      successMessage('提交成功')
      data.currentPage = 1
      getStoreList()
    })
  }

  // 新增
  async function addNewRecord(addNewEmptyLine, initialize) {
    const state = useUserStore()
    console.log(state)
    data.canSave = false
    data.currentDay = moment().format('YYYY-MM-DD')

    initOutNumber()

    const nextPage: any = deepClone(data.currentTotal)
    const enums = data.enums
    Object.assign(data, initData())
    data.enums = enums
    data.currentPage = nextPage + 1
    data.currentTotal = nextPage + 1
    data.clearFlag = true

    // 新增的时候使用自己的部门id 初始化使用领料部门id
    const {
      data: { deptId, deptName },
    } = await loginUserInfo()
    const response = await api.storeLeasingAmortizationGetContractCodeAndAddress(deptId)
    addNewEmptyLine()
    nextTick(() => {
      initialize(true)
      data.clearFlag = false
      data.depDict = {}
      data.depDict.deptName = deptName
      data.depDict.deptId = deptId
      data.enums = response.data
      console.log(data, response)
    })
  }

  function onPrint() {
    const summary = data.tableData.reduce((prev, curr) => {
      prev = prev + Number(curr.number)
      return prev
    }, 0)
    const firstData = data.tableData[0] || {}
    const storeName = firstData.houseName

    data.dialogData = {
      outNumber: data.outNumber,
      currentDay: data.currentDay,
      deptName: data.depDict.deptName,
      deptId: '',
      storeCode: '',
      storeName,
      createBy: data.createBy,
      checkUserName: data.checkUserName,
      summary,
      tableData: data.tableData,
    }
    data.outPrintDialog = true
  }

  function onSearch() {
    data.currentPage = 1
    data.currentSize = 1

    getStoreList()
  }

  function saveStore(params) {
    api
      .saveOutStore({
        ...params,
        houseAddress: data.houseAddress,
        contractCode: data.contractCode,
      })
      .then((res) => {
        data.canSave = true
        successMessage('提交成功')
        data.clearFlag = true
        nextTick(() => {
          data.clearFlag = false
        })
        data.currentPage = 1
        data.currentDetailPage = 1
        getStoreList()
      })
  }

  async function updateStore(params) {
    console.info('🚀 ~ file:useEdit method:updateStore line:296 -----', params)
    await api.updateOutStore({
      ...params,
      houseAddress: (data.enums.find((e) => e.contractCode === data.contractCode) || {}).houseAddress,
      contractCode: data.contractCode,
    })
    data.canSave = true
    successMessage('提交成功')
    data.clearFlag = true
    nextTick(() => {
      data.clearFlag = false
    })
    data.currentPage = 1
    data.currentDetailPage = 1
    getStoreList()
  }

  async function saveServerData() {
    const { currentStoreId, outNumber, depDict, outType } = data
    const outDetails = data.tableData
      .filter((item) => item.goodsCode)
      .map((item) => ({
        amortizationStatus: item.amortizationStatus,
        id: item.id,
        amount: Number(item.amount || 0),
        batchNo: item.batchNo,
        goodsCode: item.goodsCode,
        goodsId: item.goodsId,
        houseId: item.houseId,
        number: item.number,
        priceAmount: item.priceAmount,
        remark: item.remark,
        version: item.version,
      }))

    const params = {
      outDetails,
      id: currentStoreId, // 列表id
      outCode: outNumber,
      // outDeptId: depDict.deptIdList ? depDict.deptIdList[depDict.deptIdList.length - 1] : '',
      deptId: depDict.deptId || '',
      deptName: depDict.deptName || '',
      outType,
    }

    // 未选择部门和类型未通过
    // if (!validateParams(params)) return
  }

  function importExcel(file) {
    const { tableData = [] } = data
    // 第一次导入Excel数据不展示确认框
    if (tableData.length === 1 || !data.currentStoreId) {
      uploadExcelData(file)
    } else {
      ElMessageBox.confirm('导入Excel模板将覆盖当前数据', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          // TODO: 导入Excel前删除原有数据
          const response = await api.clearOutStore(data.currentStoreId)
          uploadExcelData(file)
        })
        .catch(() => {
          uploadInput.value.value = ''
          return false
        })
    }
  }
  return {
    validateParams,
    onSave,
    onEdit,
    onReset,
    resetFun,
    onDelete,
    onApprove,
    onAdverse,
    onInvalid,
    addNewRecord,
    onPrint,
    onSearch,
    saveStore,
    updateStore,
    importExcel,
  }
}

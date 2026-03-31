import moment from 'moment/moment'
import { useRouter } from 'vue-router'
import * as api from '@/api/inAndOutManagement'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { deepClone } from '@hz_org/utils'

/**
 * @Path src\views\repertory\hooks\usePage.ts
 * @Description 页面主要逻辑
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-27  09:06
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-27  09:06
 */

export const usePage = () => {
  const data = reactive({
    butPcPerm: [],
    canSave: true,
    currentDay: moment().format('YYYY-MM-DD'),
    addNumber: '', // 新增编码(入库编号)
    supplierOptions: '',
    supplierId: '',
    inMode: '', // 采购方式
    inModeOpitions: [
      {
        label: '现购',
        value: 1,
      },
      {
        label: '赊购',
        value: 2,
      },
      {
        label: '回购',
        value: 3,
      },
    ],
    purchase: '',
    version: '',
    checkStatus: 1, // 1：待审核 2：已审核 3：作废
    tableData: [],
    goodsList: [], // 物料信息
    storeOptions: '', // 仓库dict
    currentInStoreId: '', // 当前入库单id
    currentPage: 1,
    currentSize: 1,
    currentTotal: 0,
    currentDetailPage: 1,
    currentDetailSize: 1,
    currentDetailTotal: 0,
    checkedRow: [],
    checkUserName: '',
    checkDate: '',
    keepAccounts: '', // 记账时间
    createBy: '',
    hasNextPage: false, // 是否存在下一单（下一单是否空单）
    downlaodPath: `${process?.env?.VUE_APP_BASE_API}/excel/RuKu.xlsx`,
    needNewEmptyData: true, // 查询明细默认新增一条数据
    hrefInCode: '', // 通过入库单序时簿跳转到该页面
  })
  async function test() {
    const { currentInStoreId, currentDetailPage, currentDetailSize } = data
    // 列表包含详情 数据 格式[{detail:[...{}]}]
    const res = await api.getInStoreDetails({
      id: currentInStoreId,
      current: currentDetailPage,
      size: currentDetailSize,
    })

    const resData = res.data[0] || {}
    const detailList = res.data[0]?.detail || []
    const currentRecord = (detailList || [])[0]

    data.currentTotal = res.total
    data.checkStatus = currentRecord?.checkStatus || 1

    // 新入库单增加入库编号
    if (detailList.length === 0) {
      initAddNumber()
    }

    // 若存在入库单, 初始化入库单明细数据
    if (currentRecord?.id) {
      data.supplierId = resData.supplierId
      data.inMode = resData.inMode
      data.checkUserName = resData.checkUserName
      data.checkDate = resData.checkDate
      data.createBy = resData.createBy
      data.currentDay = resData.inDate
      data.currentInStoreId = resData.id

      // data.keepAccounts = currentRecord.keepAccounts

      if (!currentRecord.inCode) {
        initAddNumber()
      } else {
        data.addNumber = resData.inCode
      }
      data.currentDetailTotal = res.total
      data.tableData = res.data[0]?.detail || []
    } else {
      addNewEmptyData()
    }
  }

  /**
   * @desc 向表格添加一行空数据
   */
  function addNewEmptyData() {
    nextTick(() => {
      data.tableData.push({
        id: '', // 明细id
        batchNo: '', // 批号
        goodsId: '', // 物料id
        goodsCode: '', // 物料代码
        goodsAbbr: '', // 物料名称
        goodsModel: '', // 规格型号
        houseId: '', // 仓库id
        houseName: '', // 仓库名称
        goodsUnitName: '', // 计量单位
        number: '', // 数量
        price: '', // 价格
        amount: '', // 金额
        remark: '', // 备注
        showGoodsAbbr: false,
      })
    })
  }

  /**
   * @desc 点击修改
   */
  const upDateClick = () => {
    data.canSave = false
    addNewEmptyData()
  }
  /**
   * @desc 点击新增
   */
  function addNewInStoreRecord() {
    data.canSave = false
    // 初始化日期
    data.currentDay = moment().format('YYYY-MM-DD')
    // 添加表格数据
    const copy = {
      currentDay: data.currentDay,
      addNumber: '', // 新增编码(入库编号)
      supplierOptions: '',
      supplierId: '',
      inMode: '', // 采购方式
      inModeOpitions: [
        {
          label: '现购',
          value: 1,
        },
        {
          label: '赊购',
          value: 2,
        },
        {
          label: '回购',
          value: 3,
        },
      ],
      purchase: '',
      checkStatus: 1, // 1：待审核 2：已审核 3：作废
      tableData: [],
      goodsList: [], // 物料信息
      storeOptions: '', // 仓库dict
      currentInStoreId: '', // 当前入库单id
      currentPage: 1,
      currentSize: 1,
      currentTotal: 0,
      currentDetailPage: 1,
      currentDetailSize: 1,
      currentDetailTotal: 0,
      checkedRow: [],
      checkUserName: '',
      checkDate: '',
      keepAccounts: '', // 记账时间
      createBy: '',
      hasNextPage: false, // 是否存在下一单（下一单是否空单）
      downlaodPath: `${import.meta.env.VITE_PROXY_DOMAIN_REAL}/excel/RuKu.xlsx`,
      needNewEmptyData: true, // 查询明细默认新增一条数据
      hrefInCode: '', // 通过入库单序时簿跳转到该页面
    }

    Object.assign(data, copy)
    // 设置下一单current
    const nextPage: any = deepClone(data.currentTotal)
    data.currentPage = nextPage + 1
    // data.currentTotal = nextPage + 1
    // 设置物料编码
    initAddNumber()
    // 添加下一行空数据
    addNewEmptyData()
    // 初始化枚举
    nextTick(() => {
      initialize()
    })
  }

  /**
   * @desc 选择物料代码触发
   * @param index
   * @param row
   */
  async function onInputChange(index, row: any = {}) {
    // 根据物料代码获取 物料名称和规格型号
    const res = await api.fontGetMaterial({ goodsCode: row.goodsCode })
    const { storeOptions = [] as any[] } = data as any
    const resData = res.data || []
    if (resData.length === 0) {
      errorMessage('此物料代码暂无数据')
      return
    }
    // 更新列表数据
    const tableData = deepClone(data.tableData)
    const convertData = resData.map((item, index) => ({
      id: '', // 明细id
      goodsId: item.id, // 物料id
      goodsCode: row.goodsCode, // 物料代码
      goodsAbbr: item.goodsAbbr, // 物料名称
      goodsModel: item.goodsModel, // 规格型号
      houseId: item.houseId, // 仓库id
      houseName: (storeOptions.filter((i) => i.value === item.houseId) || [])[0]['label'], // 仓库名称
      goodsUnitName: item.goodsUnitName, // 计量单位
      number: '', // 数量
      price: '', // 价格
      amount: '', // 金额
      batchNo: row.batchNo || '', // 批号
      remark: item.remark, // 备注,
    }))
    tableData[index] = convertData[0]
    data.tableData = tableData as any

    // 点击Enter键&&不存在空数据时，表格自动新增一行
    if (data.tableData.filter((v) => !v.goodsId && !v.houseId).length === 0) {
      addNewEmptyData()
    }
  }

  /**
   * @desc 选择物料代码触发 更新data数据 (主要用于回显)
   * @param visible
   * @param index
   * @param row
   */
  function onSelectVisible(visible, index, row) {
    const tableData = deepClone(data.tableData)
    tableData[index] = {
      ...row,
      showGoodsAbbr: visible,
    }
    data.tableData = tableData as any
  }

  /**
   * @desc 获取数据
   */
  async function getInStoreList(inCode?) {
    // 列表包含详情 数据 格式[{detail:[...{}]}]
    const res = await api.getInStoreDetails({
      inCode,
      current: data.currentPage,
      size: 1,
    })
    // 给最外层的data赋值
    const resData = res.data[0] || {}
    data.supplierId = resData.supplierId
    data.inMode = resData.inMode
    data.checkUserName = resData.checkUserName
    data.checkDate = resData.checkDate
    data.createBy = resData.createBy
    data.currentDay = resData.inDate
    data.currentInStoreId = resData.id
    data.version = resData.version
    data.butPcPerm = resData.butPcPerm || []
    data.currentTotal = res.total
    // 给列表数据赋值
    data.tableData = res.data[0]?.detail || []
    data.currentDetailTotal = res.total
    const detailList = resData.detail || []
    const currentRecord = (detailList || [])[0]
    data.checkStatus = currentRecord?.checkStatus || 1
    // data.keepAccounts = currentRecord.keepAccounts
    if (!resData.inCode) {
      initAddNumber()
    } else {
      data.addNumber = resData.inCode
    }
  }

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
          getInStoreList()
        })
      })
    } else {
      data.currentPage--
      nextTick(() => {
        getInStoreList()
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
      getInStoreList()
    })
  }

  // ------------------init
  /**
   * @desc 初始化页面
   */
  function initialize() {
    initSupplierDict() // 供应商类型
    initStoreOption() // 仓库dict
    initGoodsList() // 物料dict
  }

  /**
   * @desc todo 获取仓库枚举
   */
  async function initStoreOption() {
    const response = await api.requesStoreHouseType({
      houseAddress: '',
      houseAllName: '',
      houseCode: '',
      houseName: '',
      housePhone: '',
      houseUserName: '',
    })
    data.storeOptions = (response.data || []).map((item) => ({
      value: item.id,
      label: item.houseName,
    }))
  }

  /**
   * @desc todo 获取物料枚举
   */
  async function initGoodsList() {
    const res = await api.getGoodsList()
    data.goodsList = res.data || []
  }

  /**
   * @desc todo 获取入库编码
   */
  async function initAddNumber() {
    const response = await api.queryAddNumber()
    data.addNumber = response.data || ''
  }

  /**
   * @desc todo 获取供应商枚举
   */
  async function initSupplierDict() {
    const response = await api.querySupplierDict({
      supplierCode: '',
      supplierName: '',
      supplierPhone: '',
    })
    data.supplierOptions = (response.data || []).map((i) => ({
      label: i.supplierName,
      value: i.id,
    }))
  }

  return {
    data,
    initialize,
    onSelectVisible,
    addNewInStoreRecord,
    onPrev,
    onNext,
    getInStoreList,
    addNewEmptyData,
    upDateClick,
    onInputChange,
  }
}

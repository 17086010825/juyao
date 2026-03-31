import { defineStore } from 'pinia'
import { store } from '@/store/index'
const materialStore = defineStore('material', () => {
  /**
   * @desc 全局data
   */
  const globalData = reactive({
    dealId: '', // 合同id
    type: '' as '1' | '2', // 1限时 2闪卖
    dealCode: '', // 合同编码
  })

  const state = reactive({
    // 主材预算单
    allList: [], // 当前功能区域下所选中的全部数据 (不是已选中的所有数据)
    chooseList: [], // 当前四级列表页已选中的数据
    allData: [], // 提交的数据 (已选中的所有数据 key是功能区域的编码 value就是对应编码的allList)
    area: {} as any,
    // 主材收料单
    mainReceiptMaterialCheck_Data: {} as any, // 选择的物料
    supplier: {} as any, // 当前选择的供应商
    // 主材结算单
    mainMaterialClosing_Data: {} as any, // 选择的物料
    // 轻辅结算单
    lightClosing_Data: {} as any, // 选择的物料
    // 轻辅提料单
    lightChainBucket_Data: {} as any, // 选择的物料
    // 主材预算单
    mainBudget_Data: {} as any,
    // 主材提料单
    mainPicking_Data: {} as any,
    lightWorkerBudget: {} as any, // 轻辅人工预算单-新增table数据
    mainRefundBudget: {} as any, // 主材收料单-新增table数据
    lightReceipt: {} as any, // 轻辅收料单-新增table数据
    lightFreightPayment: {} as any, // 运输费付款单-新增table数据
    lightRefundBudget: {} as any, // 轻辅退料单-新增table数据
    transferMaterial: {} as any, // 调拨单-新增table数据
    transferMaterialList: [] as any, // 勾选的数据
    transferMaterialInfo: {} as any, // 调入方信息
    transferMaterialId: '' as any, // 调拨单id
  })

  /**
   * @desc 注入全局data
   * @param
   */
  const setGlobalData = (data) => {
    Object.assign(globalData, data)
  }

  // 主材预算单
  function SET_MAIN_BUDGET_DATA(data) {
    if (data === 'clear') {
      state.mainBudget_Data = {}
    } else {
      state.mainBudget_Data[data.key] = data.value
    }
  }
  // 主材提料单
  function SET_MAIN_PICKING_DATA(data) {
    if (data === 'clear') {
      state.mainPicking_Data = {}
    } else {
      state.mainPicking_Data[data.key] = data.value
    }
  }
  // 主材收料单
  function SET_MAIN_RECEIPT_MATERIAL_CHECK_DATA(data) {
    if (data === 'clear') {
      state.mainReceiptMaterialCheck_Data = {}
    } else {
      state.mainReceiptMaterialCheck_Data[data.key] = data.value
    }
  }
  function SET_MAIN_RECEIPT_SUPPLIER(data) {
    state.supplier = data
  }
  // 主材结算单
  function SET_MAIN_MATERIAL_CLOSING_DATA(data) {
    if (data === 'clear') {
      state.mainMaterialClosing_Data = {}
    } else {
      state.mainMaterialClosing_Data[data.key] = data.value
    }
  }
  // 轻辅结算单
  function SET_LIGHT_CLOSING_DATA(data) {
    if (data === 'clear') {
      state.lightClosing_Data = {}
    } else {
      state.lightClosing_Data[data.key] = data.value
    }
  }
  // 轻辅提料单
  function SET_LIGHT_CHAIN_BUCKET_DATA(data) {
    if (data === 'clear') {
      state.lightChainBucket_Data = {}
    } else {
      state.lightChainBucket_Data[data.key] = data.value
    }
  }

  function SET_LIGHT_WORKER_BUDGET(data) {
    state.lightWorkerBudget[data.key] = data.value
  }
  function SET_LIGHT_WORKER_BUDGET_OBJ(data) {
    state.lightWorkerBudget = data
  }
  function CLEAR_LIGHT_WORKER_BUDGET() {
    state.lightWorkerBudget = {}
  }
  function SET_MAIN_REFUND_BUDGET(data) {
    state.mainRefundBudget[data.key] = data.value
  }
  function SET_MAIN_REFUND_BUDGET_OBJ(data) {
    state.mainRefundBudget = data
  }
  function CLEAR_MAIN_REFUND_BUDGET() {
    state.mainRefundBudget = {}
  }
  function SET_LIGHT_RECEIPT(data) {
    state.lightReceipt[data.key] = data.value
  }
  function SET_LIGHT_RECEIPT_OBJ(data) {
    state.lightReceipt = data
  }
  function CLEAR_LIGHT_RECEIPT() {
    state.lightReceipt = {}
  }
  function SET_FREIGHT_PAYMENT(data) {
    state.lightFreightPayment[data.key] = data.value
  }
  function SET_FREIGHT_PAYMENT_OBJ(data) {
    state.lightFreightPayment = data
  }
  function CLEAR_FREIGHT_PAYMENT() {
    state.lightFreightPayment = {}
  }
  function SET_LIGHT_REFUND_BUDGET(data) {
    state.lightRefundBudget[data.key] = data.value
  }
  function SET_LIGHT_REFUND_BUDGET_OBJ(data) {
    state.lightRefundBudget = data
  }
  function CLEAR_LIGHT_REFUND_BUDGET() {
    state.lightRefundBudget = {}
  }
  function SET_TRANSFER_MATERIAL(data) {
    state.transferMaterial = data
  }
  function CLEAR_TRANSFER_MATERIAL() {
    state.transferMaterial = {}
  }
  function SET_TRANSFER_CHECKED_LIST(data) {
    state.transferMaterialList = data
  }
  function SET_TRANSFER_MATERIAL_INFO(data) {
    state.transferMaterialInfo = data
  }
  function SET_TRANSFER_MATERIAL_ID(data) {
    state.transferMaterialId = data
  }

  // 设置 轻辅人工预算单新增数据-单个对象赋值
  function SetLightWorkerBudget(data = {}) {
    SET_LIGHT_WORKER_BUDGET(data)
  }
  // 设置 轻辅人工预算单新增数据-整个对象赋值
  function SetLightWorkerBudgetObj(data = {}) {
    SET_LIGHT_WORKER_BUDGET_OBJ(data)
  }
  // 清空 轻辅人工预算单新增数据-整个对象赋值
  function ClearLightWorkerBudget() {
    CLEAR_LIGHT_WORKER_BUDGET()
  }
  // 主材收料单-单个对象赋值
  function SetMainRefundBudget(data = {}) {
    SET_MAIN_REFUND_BUDGET(data)
  }
  // 主材收料单-整个个对象赋值
  function SetMainRefundBudgetObj(data = {}) {
    SET_MAIN_REFUND_BUDGET_OBJ(data)
  }
  // 主材收料单-清空
  function ClearMainRefundBudget() {
    CLEAR_MAIN_REFUND_BUDGET()
  }
  // 轻辅收料单-单个对象赋值
  function SetLightReceipt(data = {}) {
    SET_LIGHT_RECEIPT(data)
  }
  // 轻辅收料单-整个个对象赋值
  function SetLightReceiptObj(data = {}) {
    SET_LIGHT_RECEIPT_OBJ(data)
  }
  // 轻辅收料单-清空
  function ClearLightReceipt() {
    CLEAR_LIGHT_RECEIPT()
  }
  // 运输费付款单-单个对象赋值
  function SetFreightPayment(data = {}) {
    SET_FREIGHT_PAYMENT(data)
  }
  // 运输费付款单-整个对象赋值
  function SetFreightPaymentObj(data = {}) {
    SET_FREIGHT_PAYMENT_OBJ(data)
  }
  // 运输费付款单-清空
  function ClearFreightPayment() {
    CLEAR_FREIGHT_PAYMENT()
  }
  // 轻辅收料单-单个对象赋值
  function SetLightRefundBudget(data = {}) {
    SET_LIGHT_REFUND_BUDGET(data)
  }
  // 轻辅收料单-整个对象赋值
  function SetLightRefundBudgetObj(data = {}) {
    SET_LIGHT_REFUND_BUDGET_OBJ(data)
  }
  // 轻辅收料单-清空
  function ClearLightRefundBudget() {
    CLEAR_LIGHT_REFUND_BUDGET()
  }
  // 调拨单-单个对象赋值
  function SetTransferMaterial(data = {}) {
    SET_TRANSFER_MATERIAL(data)
  }
  // 调拨单-{addType: 1:主材 2:轻辅, allocationId: 调拨单id}
  function ClearTransferMaterial() {
    CLEAR_TRANSFER_MATERIAL()
  }
  // 调拨单-勾选物料信息
  function SetTransferCheckedList(data = []) {
    SET_TRANSFER_CHECKED_LIST(data)
  }
  // 调拨单-调入方信息
  function SetTransferMaterialInfo(data = {}) {
    SET_TRANSFER_MATERIAL_INFO(data)
  }
  function SetTransferMaterialId(data) {
    SET_TRANSFER_MATERIAL_ID(data)
  }

  return {
    globalData,
    state,

    setGlobalData,
    setMainReceiptMaterialCheck_Data: SET_MAIN_RECEIPT_MATERIAL_CHECK_DATA,
    setMainMaterialClosing_Data: SET_MAIN_MATERIAL_CLOSING_DATA,
    setLightClosing_Data: SET_LIGHT_CLOSING_DATA,
    setLightChainBucket_Data: SET_LIGHT_CHAIN_BUCKET_DATA,

    SET_MAIN_BUDGET_DATA,
    SET_MAIN_PICKING_DATA,
    SET_MAIN_RECEIPT_MATERIAL_CHECK_DATA,
    SET_MAIN_RECEIPT_SUPPLIER,
    SET_MAIN_MATERIAL_CLOSING_DATA,
    SET_LIGHT_CLOSING_DATA,
    SET_LIGHT_CHAIN_BUCKET_DATA,

    SET_LIGHT_WORKER_BUDGET,
    SET_LIGHT_WORKER_BUDGET_OBJ,
    CLEAR_LIGHT_WORKER_BUDGET,
    SET_MAIN_REFUND_BUDGET,
    SET_MAIN_REFUND_BUDGET_OBJ,
    CLEAR_MAIN_REFUND_BUDGET,
    SET_LIGHT_RECEIPT,
    SET_LIGHT_RECEIPT_OBJ,
    CLEAR_LIGHT_RECEIPT,
    SET_FREIGHT_PAYMENT,
    SET_FREIGHT_PAYMENT_OBJ,
    CLEAR_FREIGHT_PAYMENT,
    SET_LIGHT_REFUND_BUDGET,
    SET_LIGHT_REFUND_BUDGET_OBJ,
    CLEAR_LIGHT_REFUND_BUDGET,
    SET_TRANSFER_MATERIAL,
    CLEAR_TRANSFER_MATERIAL,
    SET_TRANSFER_CHECKED_LIST,
    SET_TRANSFER_MATERIAL_INFO,
    SET_TRANSFER_MATERIAL_ID,
    SetLightWorkerBudget,
    SetLightWorkerBudgetObj,
    ClearLightWorkerBudget,
    SetMainRefundBudget,
    SetMainRefundBudgetObj,
    ClearMainRefundBudget,
    SetLightReceipt,
    SetLightReceiptObj,
    ClearLightReceipt,
    SetFreightPayment,
    SetFreightPaymentObj,
    ClearFreightPayment,
    SetLightRefundBudget,
    SetLightRefundBudgetObj,
    ClearLightRefundBudget,
    SetTransferMaterial,
    ClearTransferMaterial,
    SetTransferCheckedList,
    SetTransferMaterialInfo,
    SetTransferMaterialId,
  }
})

export default function useMaterialStore() {
  return materialStore(store)
}

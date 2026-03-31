/*
 * @Description: 客源管理store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-01 08:25:37
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-29 15:18:54
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useTabAllStore } from '@/views/customer/source/management/store/useTabAllStore'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

export const useCustomerStore = defineStore('customerStore', () => {
  const customerState = reactive({
    activeTab: 'TabAll',
  })

  // 基础信息 TODO:DEL
  const defaultBaseCustomerFormParams = () => {
    return {
      id: null,
      AAAAA: null,
      BBBBB: 2,
      DDDDD: null,
      EEEEE: null,
      FFFFF: null,
      GGGGG: null,
      telList: [] as CustomerType.TelListType[],
      OAAAA: null,
      OBBBB: null,
      OCCCC: null,
      ODDDD: null,
      OEEEE: null,
    }
  }

  // 买新房 TODO:DEL
  const defaultNewHouseFormParams = () => {
    return {
      id: null,
      AAAAA: null,
      BBBBB: 2,
      DDDDD: null,
      EEEEE: null,
      FFFFF: null,
      GGGGG: 1,
      telList: [] as CustomerType.TelListType[],
      OAAAA: null,
      OBBBB: null,
      OCCCC: null,
      ODDDD: null,
      OEEEE: null,
      // 意愿
      demandLevel: 1,
      // 是否急切
      isUrgent: 0,
      // 目的
      direction: null,
      // 用途
      purpose: null,
      // 价位
      priceMin: null,
      priceMax: null,
      // TODO:单位必填？
      // 面积
      areaMin: null,
      areaMax: null,
      // 居室
      roomMin: null,
      roomMax: null,
      // TODO: 区域 ？缺接口
      // 朝向
      orientation: [] as number[],
      // 楼层
      floorMin: null,
      floorMax: null,
      // 装修
      decorateType: [] as number[],
      // 产权年限
      demandProperty: null,
      // 房态
      flagExist: null,
      // 付款方式
      payType: null,
      // 首付
      beginPayMin: null,
      beginPayMax: null,
      // 月供
      monthPayMin: null,
      monthPayMax: null,
      // 备注
      remark: null,
      version: 0,
    }
  }

  // 买二手 TODO:DEL
  const defaultSecondHouseFormParams = () => {
    return {
      id: null,
      AAAAA: null,
      BBBBB: 2,
      DDDDD: null,
      EEEEE: null,
      FFFFF: null,
      GGGGG: 1,
      telList: [] as CustomerType.TelListType[],
      OAAAA: null,
      OBBBB: null,
      OCCCC: null,
      ODDDD: null,
      OEEEE: null,
      // 需求信息
      YY: 1,
      SFJQ: 0,
      MD: null,
      YT: null,
      ZDJW: null,
      ZGJW: null,
      ZXMJ: null,
      ZDMJ: null,
      ZXJS: null,
      ZDJS: null,
      CX: null,
      ZXLC: null,
      ZDLC: null,
      ZX: null,
      CQNX: null,
      ZXFL: null,
      ZDFL: null,
      FKFS: null,
      ZXSF: null,
      ZDSF: null,
      ZXYG: null,
      ZDYG: null,
      remarks: null,
    }
  }

  // 租赁 TODO:DEL
  const defaultRentHouseFormParams = () => {
    return {
      id: null,
      AAAAA: null,
      BBBBB: 2,
      DDDDD: null,
      EEEEE: null,
      FFFFF: null,
      GGGGG: 1,
      telList: [] as CustomerType.TelListType[],
      OAAAA: null,
      OBBBB: null,
      OCCCC: null,
      ODDDD: null,
      OEEEE: null,
      // 需求信息
      YY: 1,
      SFJQ: 0,
      FKZQ: [] as number[],
      YT: null,
      ZDJW: null,
      ZGJW: null,
      ZXMJ: null,
      ZGMJ: null,
      ZXJS: null,
      ZDJS: null,
      QY: null,
      PT: [] as number[],
      CX: [] as number[],
      ZXLC: null,
      ZDLC: null,
      remarks: null,
    }
  }

  // 金融 TODO:DEL
  const defaultFinancialHouseFormParams = () => {
    return {
      id: null,
      AAAAA: null,
      BBBBB: 2,
      DDDDD: null,
      EEEEE: null,
      FFFFF: null,
      GGGGG: 1,
      telList: [] as CustomerType.TelListType[],
      OAAAA: null,
      OBBBB: null,
      OCCCC: null,
      ODDDD: null,
      OEEEE: null,
      // 需求信息
      YY: 1,
      SFJQ: 0,
      DKJE: null,
      DKQX: [] as number[],
      DKLX: [] as number[],
      KHZC: null,
      KHFZ: null,
      KHZX: null,
      remarks: null,
    }
  }

  // 装修 TODO:DEL
  const defaultFitmentHouseFormParams = () => {
    return {
      id: null,
      AAAAA: null,
      BBBBB: 2,
      DDDDD: null,
      EEEEE: null,
      FFFFF: null,
      GGGGG: 5,
      telList: [] as CustomerType.TelListType[],
      OAAAA: null,
      OBBBB: null,
      OCCCC: null,
      ODDDD: null,
      OEEEE: null,
      // 需求信息
      YY: 1,
      SFJQ: 0,
      ZXYS: null,
      ZDYS: null,
      ZXMJ: null,
      ZDMJ: null,
      FG: [] as number[],
      QY: [] as number[],
      XXDZ: null,
      remarks: null,
    }
  }

  // 新增客源-第一步基础公用表单 TODO:DEL
  const baseCustomerFormState = reactive<CustomerType.BaseCustomerForm>(defaultBaseCustomerFormParams())

  // 买新房formState TODO:DEL
  const newHouseFormState = reactive<CustomerType.NewHouseFormState>(defaultNewHouseFormParams())

  // 买二手formState TODO:DEL
  const secondHouseFormState = reactive<CustomerType.SecondHouseFormState>(defaultSecondHouseFormParams())

  // 租赁formState TODO:DEL
  const rentHouseFormState = reactive<CustomerType.RentHouseFormState>(defaultRentHouseFormParams())

  // 金融formState TODO:DEL
  const financialFormState = reactive<CustomerType.FinancialFormState>(defaultFinancialHouseFormParams())

  // 装修 TODO:DEL
  const fitmentFormState = reactive<CustomerType.FitmentFormState>(defaultFitmentHouseFormParams())

  // TODO: DEL
  const customerDialogState = reactive({
    id: null,
    type: null as CustomerType.OpenCustomerDialogType,
    needType: null as CustomerType.NeedType,
    visible: false,
  })

  // 日期配置框 TODO:DEL
  const shortcuts = [
    {
      text: '近一周',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
        return [start, end]
      },
    },
    {
      text: '近一月',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
        return [start, end]
      },
    },
    {
      text: '近三个月',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
        return [start, end]
      },
    },
  ]

  // 初始化下拉配置项 TODO:DEL
  async function initEnums() {
    await initEnum()
  }

  function handleTabClick(tab: TabsPaneContext) {
    console.log('handleTabClick::::', tab.paneName)
    customerState.activeTab = `${tab.paneName}`
  }

  /**
   * 关闭 新增&编辑客源弹窗(客源列表新增) TODO:DEL
   */
  function closeCustomerDialog() {
    console.log('🚀 ~ file: useCustomerStore.ts ~ line 325 ~ l')
    customerDialogState.id = null
    customerDialogState.type = null
    customerDialogState.needType = null
    customerDialogState.visible = false
  }

  /**
   * 重置tab页state TODO:DEL
   */
  function clearDialogState() {
    Object.assign(baseCustomerFormState, defaultBaseCustomerFormParams())
    Object.assign(secondHouseFormState, defaultSecondHouseFormParams())
    Object.assign(newHouseFormState, defaultNewHouseFormParams())
    Object.assign(rentHouseFormState, defaultRentHouseFormParams())
    Object.assign(financialFormState, defaultFinancialHouseFormParams())
    Object.assign(fitmentFormState, defaultFitmentHouseFormParams())
  }

  /**
   * 新增买二手需求 TODO:DEL
   * @param {CustomerType.SecondHouseFormState} form
   */
  const requestAddSecondHouse = async (form: CustomerType.SecondHouseFormState) => {
    const { getList } = useTabAllStore()
    await api.addSecondHouseCustomer()
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    getList()
  }

  /**
   * 新增买新房客源(客源+需求)
   * @param {CustomerType.NewHouseFormState} form
   */
  const requestAddNewHouseCustomer = async (form: CustomerType.NewHouseFormState, emits) => {
    const { getList } = useTabAllStore()
    await api.addNewHouseCustomer()
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    getList()
  }

  /**
   * 编辑买新房客源信息TODO:DEL
   * @param {CustomerType.NewHouseFormState} form
   */
  const requestEditNewHouseCustomer = async (form: CustomerType.NewHouseFormState, emits) => {
    // TODO:新起一个接口
    await api.addNewHouseCustomer()
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    emits('close')
  }

  /**
   * 新增租赁需求
   * @param {CustomerType.RentHouseFormState} form
   */
  const requestAddRentHouse = async (form: CustomerType.RentHouseFormState) => {
    const { getList } = useTabAllStore()
    await api.addRentHouseCustomer()
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    getList()
  }

  /**
   * 新增金融需求
   * @param {CustomerType.FinancialFormState} form
   */
  const requestAddFinancialHouse = async (form: CustomerType.FinancialFormState) => {
    const { getList } = useTabAllStore()
    await api.addFinancialHouseCustomer()
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    getList()
  }

  /**
   * 新增装修需求
   * @param {CustomerType.FitmentFormState} form
   */
  const requestAddFitmentHouse = async (form: CustomerType.FitmentFormState) => {
    const { getList } = useTabAllStore()
    await api.addFitmentHouseCustomer()
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    getList()
  }

  /**
   * 根据需求id获取需求基本信息
   * @param {string} id
   */
  const requestCustomerDemandInfo = async (id: string) => {
    const res: any = await api.getCustomerDemandInfo(id)
    return res.data || {}
  }

  /**
   * 新增买新房需求
   * @param {CustomerType.NewHouseFormState} form
   */
  const requestAddNewHouseDemand = async (form: CustomerType.NewHouseFormState, emits) => {
    await api.addNewHouseDemandFromDetail(form)
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    emits('close')
  }

  /**
   * 编辑买新房需求
   * @param {CustomerType.NewHouseFormState} form
   */
  const requestEditNewHouseDemand = async (form: CustomerType.NewHouseFormState, emits) => {
    await api.editNewHouseDemandFromDetail(form)
    ElMessage.success('操作成功!')
    closeCustomerDialog()
    emits('close')
  }

  /**
   * 根据客源id获取客源信息
   * @param {string} guestId
   * @return {*}
   */
  const requestCustomerInfo = async (guestId: string) => {
    const res: any = await api.getCustomerInfo(guestId, 0)
    return res.data || {}
  }

  return {
    enumMap,
    shortcuts,
    customerState,
    customerDialogState,
    baseCustomerFormState,
    newHouseFormState,
    secondHouseFormState,
    rentHouseFormState,
    financialFormState,
    defaultBaseCustomerFormParams,
    fitmentFormState,
    initEnums,
    handleTabClick,
    closeCustomerDialog,
    requestAddSecondHouse,
    requestAddNewHouseCustomer,
    requestEditNewHouseCustomer,
    requestAddRentHouse,
    requestAddFinancialHouse,
    requestAddFitmentHouse,
    requestCustomerDemandInfo,
    requestAddNewHouseDemand,
    requestEditNewHouseDemand,
    requestCustomerInfo,
  }
})

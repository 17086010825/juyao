/*
 * @Description: 租赁房源： 新增&&编辑 公寓核心信息 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 16:11:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 16:16:44
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/rent/list'
import useDefaultFormFields from '@/views/house/rent/list/hook/useDefaultFormFields'
import useMessage from '@/hook/useMessage'

const { showSuccessTip } = useMessage()
const { defaultApartmentForm } = useDefaultFormFields()
interface submitFormType {
  // 1.住宅 2.别墅 3.公寓 4.商铺 5.写字楼 8.车位
  purpose: 1 | 2 | 3 | 4 | 5 | 8
  type: 'add' | 'edit' | 'open-edit'
  emits: any
  openDialog: any
}

const useSubmitHouseForm = () => {
  const validateState = reactive({
    // 下一步是否禁用
    isNextDisabled: true,
  })

  // 房源信息
  const apartmentForm = reactive(defaultApartmentForm())

  // 提交表单
  function handleSubmit(data: submitFormType) {
    const formatMap = {
      // 住宅
      1: submitDwelling,
      // 别墅
      2: submitVilla,
      // 公寓
      3: submitApartment,
      // 商铺
      4: submitShop,
      // 写字楼
      5: submitOffice,
      // 车位
      8: submitCarPort,
    }
    formatMap[data.purpose](data.type, data.emits, data.openDialog)
  }

  /**
   * 住宅：新增&更新&开盘修改
   * @param {*} emits
   * @param {*} openDialog
   */
  const submitDwelling = async (type, emits, openDialog) => {
    console.log('params:', apartmentForm)
    const fetchFn = {
      add: api.addSecondDwelling,
      edit: api.updateRentDwelling,
      'open-edit': api.updateRentOpenDwelling,
    }
    const res: any = await fetchFn[type](apartmentForm)
    const data = res.data || {}
    if (data.flagSucceed) {
      if (type === 'add') {
        showSuccessTip(`录入成功`, `房源编号: ${data.codeDeal}`)
      } else {
        ElMessage.success('操作成功')
      }
      emits('submit')
    } else {
      openDialog('VillageAndTelRepeatDialog', {
        flagHeavyEdge: data.flagHeavyEdge,
        heavyEdgeType: data.heavyEdgeType,
        houseId: data.houseId,
        failCount: data.failCount,
        heavyEdgeCodeDeal: data.heavyEdgeCodeDeal,
        flagPhoneRepetition: data.flagPhoneRepetition,
        contacts: data.contacts,
      })
    }
  }

  /**
   * 别墅：新增&更新&开盘修改
   * @param {*} emits
   * @param {*} openDialog
   */
  const submitVilla = async (type, emits, openDialog) => {
    console.log('params:', apartmentForm)
    const fetchFn = {
      add: api.addRentVilla,
      edit: api.updateRentVilla,
      'open-edit': api.updateRentOpenVilla,
    }
    const res: any = await fetchFn[type](apartmentForm)
    const data = res.data || {}
    if (data.flagSucceed) {
      if (type === 'add') {
        showSuccessTip(`录入成功`, `房源编号: ${data.codeDeal}`)
      } else {
        ElMessage.success('操作成功')
      }
      emits('submit')
    } else {
      openDialog('VillageAndTelRepeatDialog', {
        flagHeavyEdge: data.flagHeavyEdge,
        heavyEdgeType: data.heavyEdgeType,
        houseId: data.houseId,
        failCount: data.failCount,
        heavyEdgeCodeDeal: data.heavyEdgeCodeDeal,
        flagPhoneRepetition: data.flagPhoneRepetition,
        contacts: data.contacts,
      })
    }
  }

  /**
   * 公寓：新增&更新&开盘修改
   * @param {*} emits
   */
  const submitApartment = async (type, emits, openDialog) => {
    console.log('params:', apartmentForm)
    const fetchFn = {
      add: api.addRentApartment,
      edit: api.updateRentApartment,
      'open-edit': api.updateRentOpenApartment,
    }
    const res: any = await fetchFn[type](apartmentForm)
    const data = res.data || {}
    if (data.flagSucceed) {
      if (type === 'add') {
        showSuccessTip(`录入成功`, `房源编号: ${data.codeDeal}`)
      } else {
        ElMessage.success('操作成功')
      }
      emits('submit')
    } else {
      openDialog('VillageAndTelRepeatDialog', {
        flagHeavyEdge: data.flagHeavyEdge,
        heavyEdgeType: data.heavyEdgeType,
        houseId: data.houseId,
        failCount: data.failCount,
        heavyEdgeCodeDeal: data.heavyEdgeCodeDeal,
        flagPhoneRepetition: data.flagPhoneRepetition,
        contacts: data.contacts,
      })
    }
  }

  /**
   * 商铺：新增&更新&开盘修改
   * @param {*} emits
   * @param {*} openDialog
   */
  const submitShop = async (type, emits, openDialog) => {
    console.log('params:', apartmentForm)
    const fetchFn = {
      add: api.addRentShop,
      edit: api.updateRentShop,
      'open-edit': api.updateRentOpenShop,
    }
    const res: any = await fetchFn[type](apartmentForm)
    const data = res.data || {}
    if (data.flagSucceed) {
      if (type === 'add') {
        showSuccessTip(`录入成功`, `房源编号: ${data.codeDeal}`)
      } else {
        ElMessage.success('操作成功')
      }
      emits('submit')
    } else {
      openDialog('VillageAndTelRepeatDialog', {
        flagHeavyEdge: data.flagHeavyEdge,
        heavyEdgeType: data.heavyEdgeType,
        houseId: data.houseId,
        failCount: data.failCount,
        heavyEdgeCodeDeal: data.heavyEdgeCodeDeal,
        flagPhoneRepetition: data.flagPhoneRepetition,
        contacts: data.contacts,
      })
    }
  }

  /**
   * 写字楼：新增&更新&开盘修改
   * @param {*} emits
   * @param {*} openDialog
   */
  const submitOffice = async (type, emits, openDialog) => {
    console.log('params:', apartmentForm)
    const fetchFn = {
      add: api.addRentOffice,
      edit: api.updateRentOffice,
      'open-edit': api.updateRentOpenOffice,
    }
    const res: any = await fetchFn[type](apartmentForm)
    const data = res.data || {}
    if (data.flagSucceed) {
      if (type === 'add') {
        showSuccessTip(`录入成功`, `房源编号: ${data.codeDeal}`)
      } else {
        ElMessage.success('操作成功')
      }
      emits('submit')
    } else {
      openDialog('VillageAndTelRepeatDialog', {
        flagHeavyEdge: data.flagHeavyEdge,
        heavyEdgeType: data.heavyEdgeType,
        houseId: data.houseId,
        failCount: data.failCount,
        heavyEdgeCodeDeal: data.heavyEdgeCodeDeal,
        flagPhoneRepetition: data.flagPhoneRepetition,
        contacts: data.contacts,
      })
    }
  }

  /**
   * 车位：新增&更新&开盘修改
   * @param {*} emits
   * @param {*} openDialog
   */
  const submitCarPort = async (type, emits, openDialog) => {
    console.log('params:', apartmentForm)
    const fetchFn = {
      add: api.addRentCarPort,
      edit: api.updateRentCarPort,
      'open-edit': api.updateRentOpenCarPort,
    }
    const res: any = await fetchFn[type](apartmentForm)
    const data = res.data || {}
    if (data.flagSucceed) {
      if (type === 'add') {
        showSuccessTip(`录入成功`, `房源编号: ${data.codeDeal}`)
      } else {
        ElMessage.success('操作成功')
      }
      emits('submit')
    } else {
      openDialog('VillageAndTelRepeatDialog', {
        flagHeavyEdge: data.flagHeavyEdge,
        heavyEdgeType: data.heavyEdgeType,
        houseId: data.houseId,
        failCount: data.failCount,
        heavyEdgeCodeDeal: data.heavyEdgeCodeDeal,
        flagPhoneRepetition: data.flagPhoneRepetition,
        contacts: data.contacts,
      })
    }
  }

  return {
    validateState,
    apartmentForm,
    handleSubmit,
  }
}

export default useSubmitHouseForm

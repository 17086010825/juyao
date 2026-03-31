/*
 * @Description: 新增&编辑客源、需求 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-07 16:09:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 08:47:57
 */
import type { Ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import * as api from '@/api/customer'

interface submitFormType {
  // 客源id
  guestId?: string
  demandId?: string
  type: 'add-customer' | 'add-demand' | 'edit-demand' | 'edit-customer'
  // 1:买新房 2:买二手 3:租房 4:金融 5:装修
  demandType: 1 | 2 | 3 | 4 | 5
  // 客源信息ref
  customerRef: Ref
  // 需求信息ref
  remandRef: Ref
  emits: any
}

// 客源信息
const defaultCustomerInfoForm = () => {
  return {
    id: null,
    guestName: null,
    guestSex: 2,
    guestSource: null,
    guestQual: null,
    guestHaveHouse: null,
    demandType: null,
    guestTelList: [] as CustomerType.TelListType[],
    guestAge: null,
    guestMaritalStatus: null,
    guestNation: null,
    guestIdCard: null,
    remark: null,
    version: null,
  }
}

// 买新房-需求
const defaultNewDemandForm = () => {
  return {
    // 意愿
    demandLevel: 1,
    // 是否急切
    isUrgent: 0,
    // 目的
    direction: null,
    // 房屋用途
    purpose: null,
    // 价位
    priceMin: null,
    priceMax: null,
    // 面积
    areaMin: null,
    areaMax: null,
    // 居室
    roomCode: [],
    // 区域
    expectAreaCodes: [],
    // 朝向
    orientation: null,
    // 楼层
    floorMin: null,
    floorMax: null,
    // 装修
    renovationCode: [],
    // 产权年限
    demandProperty: [],
    // 房态
    houseNewStatus: null,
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
    // 版本号
    version: 0,
    // 心里价位-必填项
    priceRequired: 0,
    // 面积-必填项
    areaRequired: 0,
    // 楼层-必填项
    floorRequired: 0,
    // 首付-必填项
    beginPayRequired: 0,
    // 月供-必填项
    monthPayRequired: 0,
  }
}

// 买二手-需求
const defaultSecondDemandForm = () => {
  return {
    // 意愿
    demandLevel: 1,
    // 是否急切
    isUrgent: 0,
    // 目的
    direction: null,
    // 房屋用途
    purpose: null,
    // 价位
    priceMin: null,
    priceMax: null,
    // 面积
    areaMin: null,
    areaMax: null,
    // 居室
    roomCode: [],
    // 区域
    expectAreaCodes: [],
    // 朝向
    orientation: null,
    // 楼层
    floorMin: null,
    floorMax: null,
    // 装修
    renovationCode: null,
    // 产权年限
    demandProperty: [],
    // 房龄
    houseAgeMin: null,
    houseAgeMax: null,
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
    // 版本号
    version: null,
    // 心里价位
    priceRequired: 0,
    // 面积-必填项
    areaRequired: 0,
    // 楼层-必填项
    floorRequired: 0,
    // 房龄-必填项
    houseAgeRequired: 0,
    // 首付-必填项
    beginPayRequired: 0,
    // 月供-必填项
    monthPayRequired: 0,
  }
}

// 租房-需求
const defaultRentDemandForm = () => {
  return {
    // 意愿
    demandLevel: 1,
    // 是否急切
    isUrgent: 0,
    // 用途
    purpose: null,
    // 付款周期
    leasePayCycle: [],
    // 价位
    priceMin: null,
    priceMax: null,
    // 面积
    areaMin: null,
    areaMax: null,
    // 居室
    roomCode: [],
    // 区域
    expectAreaCodes: [],
    // 配套
    leaseFacilities: [],
    // 楼层
    floorMin: null,
    floorMax: null,
    // 朝向
    orientation: null,
    // 备注
    remark: null,
    // 版本号
    version: null,
    // 心里价位-必填项
    priceRequired: 0,
    // 面积-必填项
    areaRequired: 0,
    // 楼层-必填项
    floorRequired: 0,
  }
}

// 金融-需求
const defaultFinancialDemandForm = () => {
  return {
    // 意愿
    demandLevel: 1,
    // 是否急切
    isUrgent: 0,
    // 贷款金额
    financeLoanPrice: null,
    // 贷款期限
    financeLoanTerm: [],
    // 贷款类型
    financeLoanType: [],
    // 客户资产
    financeCustomerAssets: null,
    // 客户负债
    financeCustomerLiabilities: null,
    // 客户征信
    financeCustomerReputation: null,
    // 备注
    remark: null,
    // 版本号
    version: null,
  }
}

// 装修-需求
const defaultFitmentDemandForm = () => {
  return {
    // 意愿
    demandLevel: 1,
    // 是否急切
    isUrgent: 0,
    // 预算
    priceMin: null,
    priceMax: null,
    // 面积
    decorateArea: null,
    // 风格
    decorCustomerStyle: [],
    // 区域
    expectAreaCodes: [],
    // 详细地址
    address: null,
    // 备注
    remark: null,
    // 版本号
    version: 0,
  }
}

const useDemandSubmitForm = () => {
  // 客源信息
  const customerInfoForm = reactive(defaultCustomerInfoForm())

  // 新房-需求
  const newDemandForm = reactive(defaultNewDemandForm())

  // 二手-需求
  const secondDemandForm = reactive(defaultSecondDemandForm())

  // 租房 需求
  const rentDemandForm = reactive(defaultRentDemandForm())

  // 金融 需求
  const financialDemandForm = reactive(defaultFinancialDemandForm())

  // 装修 需求
  const fitmentDemandForm = reactive(defaultFitmentDemandForm())

  // 提交表单
  function handleSubmit(data: submitFormType) {
    // 买新房
    if (data.demandType === 1) {
      switch (data.type) {
        case 'add-customer':
          submitAddNewCustomer(data.remandRef, data.emits)
          break
        case 'add-demand':
          submitAddNewDemand(data.guestId, data.remandRef, data.emits)
          break
        case 'edit-customer':
          submitEditCustomer(data.customerRef, data.emits)
          break
        case 'edit-demand':
          submitEditNewDemand(data.demandId, data.remandRef, data.emits)
          break
      }
    }

    // 买二手
    if (data.demandType === 2) {
      switch (data.type) {
        case 'add-customer':
          submitAddSecondCustomer(data.remandRef, data.emits)
          break
        case 'add-demand':
          submitAddSecondDemand(data.guestId, data.remandRef, data.emits)
          break
        case 'edit-customer':
          submitEditCustomer(data.customerRef, data.emits)
          break
        case 'edit-demand':
          submitEditSecondDemand(data.demandId, data.remandRef, data.emits)
          break
      }
    }

    // 租房
    if (data.demandType === 3) {
      switch (data.type) {
        case 'add-customer':
          submitAddRentCustomer(data.remandRef, data.emits)
          break
        case 'add-demand':
          submitAddRentDemand(data.guestId, data.remandRef, data.emits)
          break
        case 'edit-customer':
          submitEditCustomer(data.customerRef, data.emits)
          break
        case 'edit-demand':
          submitEditRentDemand(data.demandId, data.remandRef, data.emits)
          break
      }
    }

    // 金融
    if (data.demandType === 4) {
      switch (data.type) {
        case 'add-customer':
          submitAddFinancialCustomer(data.remandRef, data.emits)
          break
        case 'add-demand':
          submitAddFinancialDemand(data.guestId, data.remandRef, data.emits)
          break
        case 'edit-customer':
          submitEditCustomer(data.customerRef, data.emits)
          break
        case 'edit-demand':
          submitEditFinancialDemand(data.demandId, data.remandRef, data.emits)
          break
      }
    }

    // 装修
    if (data.demandType === 5) {
      switch (data.type) {
        case 'add-customer':
          submitAddFitmentCustomer(data.remandRef, data.emits)
          break
        case 'add-demand':
          submitAddFitmentDemand(data.guestId, data.remandRef, data.emits)
          break
        case 'edit-customer':
          submitEditCustomer(data.customerRef, data.emits)
          break
        case 'edit-demand':
          submitEditFitmentDemand(data.demandId, data.remandRef, data.emits)
          break
      }
    }
  }

  /**
   * 新增客源：买新房
   *
   * @param {*} purpose
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddNewCustomer = async (remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (newDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const requiredForm = remandRef.value.requiredForm
        const params = {
          guestInfo: customerInfoForm,
          guestDetail: {
            ...newDemandForm,
            expectAreaCodes,
            // 心里价位
            priceRequired: requiredForm.priceRequired,
            // 面积
            areaRequired: requiredForm.areaRequired,
            // 楼层
            floorRequired: requiredForm.floorRequired,
            // 首付
            beginPayRequired: requiredForm.beginPayRequired,
            // 月供
            monthPayRequired: requiredForm.monthPayRequired,
            // 区域
            expectAreaRequired: requiredForm.expectAreaRequired,
          },
        }
        console.log('新增客源：买新房params:::::>>>>>', params)
        await api.addNewCustomerDemand(params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增需求：买新房
   *
   * @param {*} purpose
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddNewDemand = async (guestId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (newDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const requiredForm = remandRef.value.requiredForm
        const params = {
          ...newDemandForm,
          expectAreaCodes,
          // 心里价位
          priceRequired: requiredForm.priceRequired,
          // 面积
          areaRequired: requiredForm.areaRequired,
          // 楼层
          floorRequired: requiredForm.floorRequired,
          // 首付
          beginPayRequired: requiredForm.beginPayRequired,
          // 月供
          monthPayRequired: requiredForm.monthPayRequired,
          // 区域
          expectAreaRequired: requiredForm.expectAreaRequired,
        }
        console.log('新增需求：买新房params:::::>>>>>', guestId, params)
        await api.addNewDemand(guestId, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增需求：买二手
   * @param {*} guestId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddSecondDemand = async (guestId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (secondDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...secondDemandForm,
          expectAreaCodes,
          // 是否必填: 心里价位
          priceRequired: requiredForm.priceRequired,
          // 是否必填: 面积
          areaRequired: requiredForm.areaRequired,
          // 是否必填: 楼层
          floorRequired: requiredForm.floorRequired,
          // 是否必填: 房龄
          houseAgeRequired: requiredForm.houseAgeRequired,
          // 是否必填: 首付
          beginPayRequired: requiredForm.beginPayRequired,
          // 是否必填: 月供
          monthPayRequired: requiredForm.monthPayRequired,
          // 是否必填: 区域
          expectAreaRequired: requiredForm.expectAreaRequired,
        }
        console.log('新增需求：买二手params:::::>>>>>', guestId, params)
        await api.addSecondDemand(guestId, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增需求：租房
   * @param {*} guestId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddRentDemand = async (guestId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (rentDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...rentDemandForm,
          expectAreaCodes,
          // 心里价位
          priceRequired: requiredForm.priceRequired,
          // 面积
          areaRequired: requiredForm.areaRequired,
          // 楼层
          floorRequired: requiredForm.floorRequired,
          // 区域
          expectAreaRequired: requiredForm.expectAreaRequired,
        }
        console.log('新增需求：租房params:::::>>>>>', guestId, params)
        await api.addRentDemand(guestId, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增需求：金融
   * @param {*} guestId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddFinancialDemand = async (guestId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        console.log('新增需求：金融params:::::>>>>>', guestId, financialDemandForm)
        await api.addFinancialDemand(guestId, financialDemandForm)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增需求：装修
   * @param {*} guestId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddFitmentDemand = async (guestId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (fitmentDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...fitmentDemandForm,
          expectAreaCodes,
        }
        console.log('新增需求：装修params:::::>>>>>', guestId, params)
        await api.addFitmentDemand(guestId, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 编辑客源信息
   * @param {*} customerRef
   * @param {*} emits
   */
  const submitEditCustomer = async (customerRef, emits) => {
    await customerRef.value.ref.validate(async (valid) => {
      if (valid) {
        console.log('编辑客源：params:::::>>>>>', customerInfoForm)
        await api.editCustomerInfo(customerInfoForm.id, customerInfoForm.version, customerInfoForm)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增客源：买二手
   * @param {*} purpose
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddSecondCustomer = async (remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (secondDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          guestInfo: customerInfoForm,
          guestDetail: {
            ...secondDemandForm,
            expectAreaCodes,
            // 是否必填: 心里价位
            priceRequired: requiredForm.priceRequired,
            // 是否必填: 面积
            areaRequired: requiredForm.areaRequired,
            // 是否必填: 楼层
            floorRequired: requiredForm.floorRequired,
            // 是否必填: 房龄
            houseAgeRequired: requiredForm.houseAgeRequired,
            // 是否必填: 首付
            beginPayRequired: requiredForm.beginPayRequired,
            // 是否必填: 月供
            monthPayRequired: requiredForm.monthPayRequired,
            // 是否必填: 区域
            expectAreaRequired: requiredForm.expectAreaRequired,
          },
        }
        console.log('新增客源：买二手params:::::>>>>>', params)
        await api.addSecondCustomerDemand(params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增客源：租房
   * @param {*} purpose
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddRentCustomer = async (remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (rentDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          guestInfo: customerInfoForm,
          guestDetail: {
            ...rentDemandForm,
            expectAreaCodes,
            // 心里价位
            priceRequired: requiredForm.priceRequired,
            // 面积
            areaRequired: requiredForm.areaRequired,
            // 楼层
            floorRequired: requiredForm.floorRequired,
            // 区域
            expectAreaRequired: requiredForm.expectAreaRequired,
          },
        }
        console.log('新增客源：租房params:::::>>>>>', params)
        await api.addRentCustomerDemand(params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增客源：金融
   * @param {*} purpose
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddFinancialCustomer = async (remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (financialDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          guestInfo: customerInfoForm,
          guestDetail: {
            ...financialDemandForm,
            expectAreaCodes,
          },
        }
        console.log('新增客源：金融params:::::>>>>>', params)
        await api.addFinancialCustomerDemand(params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 新增客源：装修
   * @param {*} purpose
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitAddFitmentCustomer = async (remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (fitmentDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          guestInfo: customerInfoForm,
          guestDetail: {
            ...fitmentDemandForm,
            expectAreaCodes,
          },
        }
        console.log('新增客源：装修params:::::>>>>>', params)
        await api.addFitmentCustomerDemand(params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 编辑需求：买新房
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitEditNewDemand = async (demandId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (newDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...newDemandForm,
          expectAreaCodes,
          // 心里价位
          priceRequired: requiredForm.priceRequired,
          // 面积
          areaRequired: requiredForm.areaRequired,
          // 楼层
          floorRequired: requiredForm.floorRequired,
          // 首付
          beginPayRequired: requiredForm.beginPayRequired,
          // 月供
          monthPayRequired: requiredForm.monthPayRequired,
          // 区域
          expectAreaRequired: requiredForm.expectAreaRequired,
        }
        console.log('编辑需求：买新房params:::::>>>>>', params)
        await api.editNewCustomerDemand(demandId, newDemandForm.version, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 编辑需求：买二手
   * @param {*} demandId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitEditSecondDemand = async (demandId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (secondDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...secondDemandForm,
          expectAreaCodes,
          // 是否必填: 心里价位
          priceRequired: requiredForm.priceRequired,
          // 是否必填: 面积
          areaRequired: requiredForm.areaRequired,
          // 是否必填: 楼层
          floorRequired: requiredForm.floorRequired,
          // 是否必填: 房龄
          houseAgeRequired: requiredForm.houseAgeRequired,
          // 是否必填: 首付
          beginPayRequired: requiredForm.beginPayRequired,
          // 是否必填: 月供
          monthPayRequired: requiredForm.monthPayRequired,
          // 是否必填: 区域
          expectAreaRequired: requiredForm.expectAreaRequired,
        }
        console.log('编辑需求：买二手params:::::>>>>>', params)
        await api.editSecondCustomerDemand(demandId, secondDemandForm.version, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 编辑需求：租房
   * @param {*} demandId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitEditRentDemand = async (demandId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        const requiredForm = remandRef.value.requiredForm
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (rentDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...rentDemandForm,
          expectAreaCodes,
          // 心里价位
          priceRequired: requiredForm.priceRequired,
          // 面积
          areaRequired: requiredForm.areaRequired,
          // 楼层
          floorRequired: requiredForm.floorRequired,
          // 区域
          expectAreaRequired: requiredForm.expectAreaRequired,
        }
        console.log('编辑需求：租房params:::::>>>>>', params)
        await api.editRentCustomerDemand(demandId, rentDemandForm.version, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 编辑需求：金融
   * @param {*} demandId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitEditFinancialDemand = async (demandId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        console.log('编辑需求：金融params:::::>>>>>', financialDemandForm)
        await api.editFinancialCustomerDemand(demandId, financialDemandForm.version, financialDemandForm)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 编辑需求：装修
   * @param {*} demandId
   * @param {*} remandRef
   * @param {*} emits
   */
  const submitEditFitmentDemand = async (demandId, remandRef, emits) => {
    await remandRef.value.ref.validate(async (valid) => {
      if (valid) {
        // 区域数组取最后一位传给后端
        const expectAreaCodes = (fitmentDemandForm.expectAreaCodes || []).map((v) => v[v.length - 1])
        const params = {
          ...fitmentDemandForm,
          expectAreaCodes,
        }
        console.log('编辑需求：装修params:::::>>>>>', params)
        await api.editFitmentCustomerDemand(demandId, fitmentDemandForm.version, params)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  return {
    handleSubmit,
    customerInfoForm,
    newDemandForm,
    secondDemandForm,
    rentDemandForm,
    financialDemandForm,
    fitmentDemandForm,
  }
}
export default useDemandSubmitForm

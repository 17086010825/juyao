/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 15:13:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 19:33:07
 * @FilePath: \juyao-platform\src\views\rent\SubleaseOrder\store\dialog.ts
 * @Description: 门店分租弹窗
 */
import { defineStore } from 'pinia'
import { getSubDepartment } from '@/api/shopRent'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Ref } from 'vue'

export const dialogStore = defineStore('subDialog', () => {
  const state = reactive({
    visibel: true,
    form: {
      imgListForm: [],
      partyB: '',
      storeLeasingList: [],
      accountNumber: '',
      btelephone: '',
      forAndOnBehalfOf: '',
      abankOfDeposit: '',
      propertyCode: '',
      atelephone: '',
      contractCode: '',
      contractDate: '',
      depositAmount: null,
      advanceRentPaymentTime: '',
      examineAndApprove: '',
      exchangeFeeAmount: 0,
      firstParty: '',
      firstPartyIdCard: '',
      flagDel: '',
      flagValid: '',
      heatingCommitment: '',
      houseAddress: '',
      leaseAmount: '',
      leaseAmountType: '',
      leaseArea: '',
      paymentTimeLimit: '',
      propertyUndertaking: '',
      remarks: '',
      signingDateString: '',
      depId: '',
      toExamine: '',
      storeId: '',
      userIds: [],
      deptId: null,
      depParentId: '',
      storeManager: '',
      bankOfDeposit: '',
      leaseTerm: [
        {
          startDate: '',
          endDate: '',
          heatingCost: '',
          leaseAmount: '',
          propertyCost: '',
        },
      ],
      imgList: [],
    },
    rules: {
      advanceRentPaymentTime: {
        trigger: 'change',
        required: true,
        message: '请输入提前缴租时间',
      },
      leaseAmountType: {
        trigger: 'change',
        required: true,
        message: '请选择付款周期',
      },
      forAndOnBehalfOf: {
        trigger: 'change',
        required: true,
        message: '请输入甲方姓名',
      },
      partyB: { trigger: 'change', required: true, message: '请输入乙方姓名' },
      btelephone: {
        trigger: 'change',
        required: true,
        message: '请输入乙方联系电话',
      },
      userIds: {
        trigger: 'change',
        required: true,
        message: '请选择甲方所属门店',
      },
      storeId: {
        trigger: 'blur',
        required: true,
        message: '请选择租赁地址',
      },
      leaseArea: {
        trigger: 'change',
        required: true,
        message: '请输入租赁面积',
      },
      signingDateString: {
        trigger: 'change',
        required: true,
        message: '请选择签订日期',
      },
      contractDate: {
        trigger: 'change',
        required: true,
        message: '请选择录入日期',
      },
      leaseAmount: {
        trigger: 'change',
        required: true,
        message: '请输入租赁金额',
      },
      depositAmount: {
        trigger: 'change',
        required: true,
        message: '请输入押金金额',
      },
      heatingCommitment: {
        trigger: 'change',
        required: true,
        message: '请输入采暖承担',
      },
      propertyUndertaking: {
        trigger: 'change',
        required: true,
        message: '请输入物业承担',
      },
      paymentTimeLimit: {
        trigger: 'change',
        required: true,
        message: '请选择付款时限',
      },
    },
    subLoading: false,
    clearFlag: false,
    shopInfoList: [],
  })
  // 获取地址枚举
  const getHouseEnum = () => {
    getSubDepartment(state.form.depId).then((res) => {
      if (res.code === 200) {
        state.form.tel = res.data.tel
        state.form.depName = res.data.depName
        state.form.storeLeasingList = res.data.storeLeasingList
        state.shopInfoList = res.data.storeLeasingList.map((ele) => {
          return {
            storeId: ele.id,
            houseAddress: ele.houseAddress,
          }
        })
      }
    })
  }

  // 禁止input粘贴
  const handlePaste = () => {
    return false
  }

  return { state, getHouseEnum, handlePaste }
})

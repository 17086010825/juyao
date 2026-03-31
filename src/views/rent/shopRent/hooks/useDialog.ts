/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 09:05:04
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2023-01-02 10:20:21
 * @FilePath: \juyao-platform\src\views\rent\shopRent\hooks\useDiaog.ts
 * @Description: 新增函数
 */
const useDialog = () => {
  const state = reactive({
    visibel: true,
    form: {
      accountNumber: '',
      atelephone: '',
      contractCode: '',
      contractDate: '',
      depositAmount: '',
      examineAndApprove: '',
      exchangeFeeAmount: '',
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
      depParentId: '',
      toExamine: '',
      userIds: [],
      btelephone: '',
      store: '',
      storeManager: '',
      bankOfDeposit: '',
      leaseTerm: [
        {
          startDate: '',
          endDate: '',
          leaseAmount: '',
        },
      ],
      imgListForm: [],
      imgList: [],
    },
    rules: {
      firstParty: {
        trigger: 'blur',
        required: true,
        message: '请输入甲方姓名',
      },
      atelephone: {
        trigger: 'blur',
        required: true,
        message: '请输入甲方联系电话',
      },
      userIds: { trigger: 'blur', required: true, message: '请选择乙方所属门店' },
      houseAddress: {
        trigger: 'blur',
        required: true,
        message: '请输入门店地址',
      },
      leaseArea: { trigger: 'blur', required: true, message: '请输入租赁面积' },
      signingDateString: {
        trigger: 'blur',
        required: true,
        message: '请选择签订日期',
      },
      contractDate: {
        trigger: 'blur',
        required: true,
        message: '请选择录入日期',
      },
      leaseAmount: {
        trigger: 'blur',
        required: true,
        message: '请输入租赁金额',
      },
      depositAmount: {
        trigger: 'blur',
        required: true,
        message: '请输入押金金额',
      },
      heatingCommitment: {
        trigger: 'blur',
        required: true,
        message: '请输入采暖承担',
      },
      propertyUndertaking: {
        trigger: 'blur',
        required: true,
        message: '请输入物业承担',
      },
      advanceRentPaymentTime: {
        trigger: 'blur',
        required: true,
        message: '请填写提前缴租时间',
      },
    },
    subLoading: false,
    clearFlag: false,
  })

  // 禁止input粘贴
  const handlePaste = () => {
    return false
  }

  return { state, handlePaste }
}
export default useDialog

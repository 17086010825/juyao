/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 10:52:38
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-25 15:02:23
 * @FilePath: \juyao-platform\src\views\rent\shopRent\hooks\useDetail.ts
 * @Description: 详情
 */

const useDetail = () => {
  const state = reactive({
    data: {
      signingDateString: '-',
      advanceRentPaymentTime: '-',
      leaseAmountType: '-',
      leaseAmount: '-',
      depositAmount: '-',
      exchangeFeeAmount: '-',
      heatingCommitment: '-',
      propertyUndertaking: '-',
      remarks: '-',
      partyB: '',
      atelephone: '',
      accountNumber: '',
      storeManager: '',
      store: '',
      btelephone: '',
      firstParty: '',
      firstPartyIdCard: '',
    },
    toExamine: '',
    contractId: '',
    tableData: [],
  })
  return { state }
}
export default useDetail

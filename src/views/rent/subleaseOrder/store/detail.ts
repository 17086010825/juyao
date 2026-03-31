/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 10:17:06
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-28 10:59:32
 * @FilePath: \juyao-platform\src\views\rent\SubleaseOrder\store\detail.ts
 * @Description: 门店分租详情
 */
import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { storeSubletLeasingGet } from '@/api/shopRent'

export const useSubuleaseStore = defineStore('Sublease', () => {
  const route = useRoute()
  const SubuState = reactive({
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
    showViewer: false,
    tableData: [],
  })
  // 初始化详情
  const getDetails = () => {
    storeSubletLeasingGet(route.query.id).then((res) => {
      SubuState.data = res.data
      SubuState.tableData = res.data.leaseTerm || []
      SubuState.toExamine = res.data.toExamine
    })
  }

  return { getDetails, SubuState }
})

/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 10:04:43
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-02 15:49:44
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\store\detail.ts
 * @Description: 费用摊销-详情
 */
import { defineStore } from 'pinia'
import moment from 'moment'
import * as api from '@/api/shopRent'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

export const useFeeDetailStore = defineStore('feeDetail', () => {
  const router = useRouter()
  const route = useRoute()
  const feeDeState = reactive({
    moment,
    amortizationDetailDialog: false,
    tableHeight: null,
    tableData: [],
    infoData: [
      { label: '单据编号:', name: 'documentNo', value: '-' },
      { label: '合同编号:', name: 'contractCode', value: '-' },
      { label: '门店地址:', name: 'houseAddress', value: '-', style: 'grid-column-start:3; grid-column-end:5;' },
      { label: '摊销开始时间:', name: 'startTime', value: '-' },
      { label: '摊销结束时间:', name: 'endTime', value: '-' },
      { label: '装修摊销总金额:', name: 'amountOfMoney', value: '0.00' },
      { label: '兑费摊销总金额:', name: 'exchangeFeeAmount', value: '0.00' },
    ],
    billId: '',
    contractCode: '',
    dialogData: {},
  })
  // 获取详情
  const getDetail = async () => {
    const res = await api.storeDecorationAmortizationGetStoreDecorationDetails(route.query.id)
    console.log(res)
    feeDeState.tableData = res.data.storeDecorationDetailsList
    feeDeState.infoData.forEach((data) => {
      if (res.data[data.name]) {
        data.value = res.data[data.name]
        if (['amountOfMoney'].includes(data.name)) {
          data.value = `${data.value.toFixed(2)}元`
        }
        if (['startTime', 'endTime'].includes(data.name)) {
          data.value = moment(data.value, 'YYYYMMDDHHmmss').format('YYYY-MM-DD')
        }
        if (['exchangeFeeAmount'].includes(data.name)) {
          data.value = `${data.value}元`
        }
      }
    })
  }
  // 跳转详情
  const toDetail = (row) => {
    router.push({
      name: 'billDetail',
      query: { id: row.id, code: row.contractCode },
    })
  }
  // 跳转明细
  const showAmortizationDetail = (row) => {
    feeDeState.dialogData = { amortizeId: row.id }
    feeDeState.amortizationDetailDialog = true
  }

  return { feeDeState, toDetail, showAmortizationDetail, getDetail }
})

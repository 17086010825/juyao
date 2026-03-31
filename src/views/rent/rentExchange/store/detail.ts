/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 14:47:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-27 16:22:13
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\store\detail.ts
 * @Description: 房租兑费-详情
 */

import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/shopRent'
import moment from 'moment'
import { useRouter } from 'vue-router'

export const useExcDetailStore = defineStore('excDetail', () => {
  const router = useRouter()
  const excDetailState = reactive({
    dealId: '',
    dealCode: '',
    tableData: [],
    infoData: [
      { attr: 'collectionAndPayment', label: '收款编号:', value: '-' },
      { attr: 'contractCode', label: '合同编号:', value: '-' },
      {
        attr: 'houseAddress',
        label: '门店地址:',
        value: '-',
        style: 'grid-column-start:3; grid-column-end:5;',
      },
      { attr: 'startTime', label: '摊销开始时间:', value: '-', type: 'date' },
      { attr: 'endTime', label: '摊销结束时间:', value: '-', type: 'date' },
      {
        attr: 'leaseAmount',
        label: '租赁费摊销总金额:',
        value: '-',
        company: '元',
      },
      { attr: '', label: '已摊销租赁费:', value: '-', company: '元' },
      { attr: '', label: '未摊销总金额:', value: '-', company: '元' },
      { attr: '', label: '已摊销兑费:', value: '-', company: '元' },
      { attr: '', label: '未摊销兑费:', value: '-', company: '元' },
    ],
    amortizationRentDetailDialog: false,
    dialogData: {},
  })

  const getDetails = () => {
    api.getStoreAmortizationDocument(excDetailState.dealId).then((res) => {
      console.log(res)
      excDetailState.infoData.forEach((ele) => {
        if (res.data[ele.attr]) {
          ele.value = `${res.data[ele.attr]} ${ele.company || ''}`
          if (ele.type === 'date') {
            ele.value = moment(ele.value, 'YYYYMMDDhhmmss').format('YYYY-MM-DD')
          }
        }
      })
      excDetailState.tableData = res.data.storeAmortizationDetailsList || []
    })
  }
  // 跳转详情
  const toDetail = (row) => {
    router.push({
      name: 'rentBillDetail',
      query: { id: row.id, documentId: row.documentId },
    })
  }
  //明细
  const showAmortizationDetail = (row) => {
    excDetailState.dialogData = { amortizeId: row.id }
    excDetailState.amortizationRentDetailDialog = true
  }

  return { excDetailState, getDetails, toDetail, showAmortizationDetail }
})

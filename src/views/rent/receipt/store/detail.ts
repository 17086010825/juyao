/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 16:19:22
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-18 14:45:18
 * @FilePath: \juyao-platform\src\views\rent\receipt\store\detail.ts
 * @Description: 收款单-详情
 */

import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { paymentUpdateToExamine, storeLeasePaymentDetails } from '@/api/shopRent'
import moment from 'moment'

export const useRecDetailStore = defineStore('recDetail', () => {
  const detailState = reactive({
    moment,
    cost: 0,
    bank: '',
    minHeight: 0,
    headerStyle: null,
    showPaymentDialog: false,
    showUpdateDialog: false,
    addForm: {},
    heatingCost: '',
    propertyCode: '',
    leaseAmount: '',
    billId: '',
    data: {
      listPayment: [],
      totalAmount: '',
      preparer: '',
      reviewer: '',
      bookkeeper: '',
    },
    dealCode: '',
    receiptDialog: false, // 收款
    editDiaog: false,
    checkOptions: [
      { code: 0, name: '待复核', status: 'primary' },
      { code: 1, name: '待审核', status: 'primary' },
      { code: 2, name: '待付款', status: 'primary' },
      { code: 3, name: '已付款', status: 'success' },
    ],
  })

  // 获取单据列表
  const getDetail = () => {
    storeLeasePaymentDetails(detailState.billId).then((res) => {
      if (res.code === 200) {
        if (!res.data.listPayment) {
          res.data.listPayment = []
        }
        res.data.listPayment = res.data.listPayment.map((item, i, srcArr) => {
          const itemTable = []
          itemTable.push({
            detailed: '租赁费用',
            cost: item.leaseAmount,
            period: `${item.leaseStartDate}至${item.leaseEndDate}`,
          })
          if (!!item.depositAmount && item.depositAmount !== 0) {
            itemTable.push({
              detailed: '押金',
              cost: item.depositAmount,
              period: `${item.depositStartDate}至${item.depositEndDate}`,
            })
          }
          if (!!item.exchangeFeeAmount && item.exchangeFeeAmount !== 0) {
            itemTable.push({
              detailed: '兑费',
              cost: item.exchangeFeeAmount,
              period: `${item.exchangeStartDate}至${item.exchangeEndDate}`,
            })
          }
          return itemTable
        })
        detailState.data = res.data
        detailState.data.id = detailState.billId
      }
    })
  }

  // 审核
  const checkHandler = (id, type, message = '') => {
    ElMessageBox.confirm(`确定${message}?`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then((res) => {
      paymentUpdateToExamine(id, type).then((res) => {
        if (res.code === 200) {
          getDetail()
          ElMessage.success(`${message}操作成功`)
        }
      })
    })
  }

  return {
    detailState,
    getDetail,
    checkHandler,
  }
})

/**
 * @Path src\views\repertory\input\hook\useUtil.ts
 * @Description 工具hook
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-27  09:22
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-27  09:22
 */
import { ElMessageBox } from 'element-plus'
import * as api from '@/api/inAndOutManagement'
import { successMessage } from '@/utils/message'

export const useUtil = (data, uploadInput, addNewEmptyData) => {
  /**
   * @desc 格式化price
   * @param row
   */
  function calculateAmount(scope) {
    scope.row.price = Number(scope.row.amount / scope.row.number).toFixed(2)
    if (Number.isNaN(Number(scope.row.price))) {
      scope.row.price = 0
      return 0
    }

    return scope.row.price
  }

  /**
   * @desc 总金额计算
   * @param param
   */
  function getSummaries(param) {
    const { columns, data } = param
    const sums = []
    columns.forEach((column, index) => {
      if (index === 1) {
        sums[index] = '总价'
        return
      }

      const values = data.map((item) => Number(item[column.property]))
      if (column.property === 'number' || column.property === 'amount') {
        sums[index] = values.reduce((prev, curr) => {
          const value = Number(curr)
          if (!Number.isNaN(value)) {
            return Number(Number(prev || 0) + Number(curr || 0)).toFixed(2)
          } else {
            return prev
          }
        }, 0)
        sums[index] += ''
      } else {
        sums[index] = '-'
      }
    })
    return sums
  }

  /**
   * @desc 导入Excel
   * @param file
   */
  function importExcel(file) {
    const { tableData = [] } = data
    // 第一次导入Excel数据不展示确认框
    if (tableData.length === 1) {
      uploadExcelData(file)
    } else {
      ElMessageBox.confirm('导入Excel模板将覆盖当前数据', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          // 导入Excel前删除原有数据
          const response = await api.clearInStore(data.currentInStoreId)
          uploadExcelData(file)
        })
        .catch(() => {
          uploadInput.value.value = ''
          return false
        })
    }
  }

  /**
   * @desc 导入数据逻辑处理
   * @param file
   */
  function uploadExcelData(file) {
    const uploadFile = file.target.files[0]
    if (uploadFile) {
      const formData = new FormData()
      formData.append('file', uploadFile)
      this.fileUpload
        .post(api.importPeriodExcelUrl, formData, {
          baseURL: process.env.VUE_APP_BASE_API,
        })
        .then((res) => {
          successMessage('导入成功')
          const resData = res.data || {}
          const details = resData.details || []
          data.tableData = details
          addNewEmptyData()
          uploadInput.value.value = ''
        })
        .catch(() => {
          uploadInput.value.value = ''
        })
    }
  }

  return {
    calculateAmount,

    importExcel,
    getSummaries,
  }
}

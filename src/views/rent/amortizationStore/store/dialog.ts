/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-28 14:16:42
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-02 08:49:20
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\store\dialog.ts
 * @Description: 新增弹框
 */
import { type } from 'os'
import { defineStore } from 'pinia'
import * as api from '@/api/shopRent'
import moment from 'moment'
import { ElMessage, ElMessageBox } from 'element-plus'
import { number } from 'echarts'
import type { Ref } from 'vue'

export const useAmorDiaStore = defineStore('amorDia', () => {
  const formVal = () => {
    return {
      openingTime: '',
      storeManagerName: '',
      storeCode: '',
      storeManagerNo: '',
      storeName: '',
      id: '',
      amortizationDate: '',
      contractCode: '',
      houseAddress: '',
      isClose: null,
      closeTimeString: '',
      storeManagerId: 0,
      startTime: '',
      startMinTime: '',
    }
  }
  const amorDiaState = reactive({
    dialogType: -1, // 0新增顶级 1修改顶级 2新增子级 3修改子级
    typeEnum: [
      { code: 0, title: '新增' },
      { code: 1, title: '修改' },
      { code: 2, title: '新增' },
    ],
    contractEnum: [],
    form: formVal(),
    rules: {
      openingTime: {
        required: true,
        message: '请选择开店时间',
        trigger: 'change',
      },
      startTime: {
        required: true,
        message: '请选择开始日期',
        trigger: 'change',
      },
      amortizationDate: {
        required: true,
        message: '请选择承担费用日期',
        trigger: 'change',
      },
      storeManagerName: {
        required: true,
        message: '请选择店长姓名',
        trigger: ['blur', 'change'],
      },
      storeCode: {
        required: true,
        message: '请输入门店编号',
        trigger: 'change',
      },
      storeName: {
        required: true,
        message: '请输入门店姓名',
        trigger: 'change',
      },
      isClose: {
        required: true,
        message: '请选择门店状态',
        trigger: 'change',
      },
    },
    restaurants: [],
    timeout: null,
    loading: false,
    visible: true,
    faRow: {},
    faType: -1,
  })

  // 获取枚举对象
  const getType = (code) => {
    return amorDiaState.typeEnum.find((ele) => ele.code === code) || {}
  }

  // 获取地址和合同编号和门店编号
  const getContractAndAddress = (depId) => {
    return api.storeLeasingAmortizationGetAddress(depId).then((res) => {
      if (res.code === 200) {
        amorDiaState.contractEnum = res.data.map((ele = {}, index) => {
          // 将门店编号存到form
          if (index === 0) {
            amorDiaState.form.deptNum = ele.deptNum
            // amorDiaState.form.contractCode = ele.contractCode
            // amorDiaState.form.houseAddress = ele.houseAddress
          }
          // 存储合同编号和地址枚举
          return {
            contractCode: ele.contractCode,
            houseAddress: ele.houseAddress,
          }
        })
        if (!res.data.some((ele) => ele.contractCode === amorDiaState.form.contractCode)) {
          amorDiaState.form.houseAddress = ''
          amorDiaState.form.contractCode = ''
        }
      }
    })
  }

  // 选择门店名称
  const handleSelect = (item) => {
    amorDiaState.form.storeManagerNo = amorDiaState.form.storeCode = item.storeManagerNo
    // amorDiaState.form = item
    // amorDiaState.contractEnum = item.contractList || []
    // amorDiaState.form.storeManagerName = item.storeManagerName
    amorDiaState.form.storeManagerName = item.storeManagerName
    amorDiaState.form.depId = item.depId
    amorDiaState.form.storeManagerId = item.storeManagerId
    amorDiaState.form.startTime = item.startMinTime
    amorDiaState.form.startMinTime = item.startMinTime
    amorDiaState.form.amortizationDate = item.amortizationDate
    amorDiaState.contractEnum = item.contractList || []
    amorDiaState.form.openingTime = item.openingTime
  }
  // 获取弹框类型
  const getTypeDialog = () => {
    amorDiaState.dialogType = amorDiaState.faType
    if (amorDiaState.dialogType === 1) {
      if ((amorDiaState.faRow || {})['amortizationLevel'] > 1) {
        amorDiaState.dialogType = 3
      }
    }
  }

  // 查询门店名称
  const querySearchAsync = (queryString, cb) => {
    const restaurants = amorDiaState.restaurants
    if (queryString) {
      let request
      let obj

      // 顶级新增和修改 获取已有门店
      if (amorDiaState.dialogType === 0 || amorDiaState.dialogType === 1) {
        request = api.managerAndContract(amorDiaState.form.storeName)
      }
      // 子级新增和修改 获取所有门店
      if (amorDiaState.dialogType === 2 || amorDiaState.dialogType === 3) {
        request = api.getSubordinateManager(amorDiaState.faRow.parentId, amorDiaState.faRow.groupingId)
      }
      request.then((res) => {
        if (res.code === 200) {
          res.data.forEach((ele) => {
            ele.value = ele.depName
            ele.list ? (ele.hasChildren = true) : (ele.hasChildren = false)
          })

          if (res.data.length) {
            cb(res.data)
          } else {
            amorDiaState.form = formVal()
            amorDiaState.contractEnum = []
            ElMessage.warning('暂无此门店')
            cb([])
          }
        }
      })
    } else {
      cb(restaurants)
    }
  }

  // 获取门店名称下拉菜单
  const changeHandle = () => {
    let request
    let obj
    // 顶级新增和修改 获取已有门店
    if (amorDiaState.dialogType === 0 || amorDiaState.dialogType === 1) {
      request = api.managerAndContract(amorDiaState.form.storeName ? amorDiaState.form.storeName : null)
    }
    // 子级新增和修改 获取所有门店
    if (amorDiaState.dialogType === 2 || amorDiaState.dialogType === 3) {
      request = api.getSubordinateManager(amorDiaState.faRow.groupingId, amorDiaState.faRow.parentId)
      console.log(
        '🚀 ~ file: dialog.ts:195 ~ changeHandle ~ amorDiaState.faRow.groupingId, amorDiaState.faRow.parentId',
        amorDiaState.faRow.groupingId,
        amorDiaState.faRow.parentId
      )
    }
    if (!request) {
      return
    }
    return request.then((res) => {
      if (res.code === 200) {
        amorDiaState.restaurants = res.data || []
        res.data.forEach((ele) => {
          ele.value = ele.depName
        })
      }
    })
  }

  // 修改回显
  const getEditVal = () => {
    // 修改弹窗回显

    api.getStoreLeasingAmortization(amorDiaState.faRow.id).then(async (res) => {
      if (res.code === 200) {
        amorDiaState.form = res.data

        amorDiaState.form.startTime = String(res.data.startTime)
        amorDiaState.form.amortizationDate = String(res.data.amortizationDate)
        // const {
        //   depId,
        //   contractCode,
        //   storeCode,
        //   houseAddress,
        //   storeManagerNo,
        //   startTime,
        //   storeName,
        //   openingTime,
        //   storeManagerName,
        //   amortizationDate,
        //   isClose,
        //   closeTimeString
        // } = res.data
        // if (depId) amorDiaState.form.depId = depId // 门店部门id
        // amorDiaState.form.id = amorDiaState.faRow.id // id
        // amorDiaState.form.storeCode = amorDiaState.form.deptNum = storeCode // 门店编码
        // amorDiaState.form.storeName = storeName // 门店名称
        // amorDiaState.form.startTime = String(startTime)
        // amorDiaState.form.openingTime = String(openingTime) // 开店时间
        // amorDiaState.form.storeManagerName = storeManagerName // 店长姓名
        // amorDiaState.form.houseAddress = houseAddress // 门店地址
        // amorDiaState.form.storeManagerNo = storeManagerNo // 店长身份证号
        // amorDiaState.form.amortizationDate = String(amortizationDate)// 承担费用日期
        // amorDiaState.form.isClose = isClose // 门店状态
        // amorDiaState.form.closeTimeString = String(closeTimeString) // 闭店时间
        // amorDiaState.form.contractCode = contractCode// 合同编号
        // amorDiaState.form.houseAddress = houseAddress // 门店地址
      }
    })
  }

  watch(
    () => amorDiaState.form.contractCode,
    (newVal, oldVal) => {
      amorDiaState.contractEnum.forEach((ele) => {
        if (ele.contractCode === newVal) {
          amorDiaState.form.houseAddress = ele.houseAddress
        }
      })
    },
    { deep: true }
  )
  watch(
    () => amorDiaState.form.storeName,
    (nVal) => {
      if (!nVal) {
        // 清空店名，清空该店信息
        amorDiaState.contractEnum = []
        amorDiaState.form = formVal()
      }
    }
  )

  return {
    amorDiaState,
    getType,
    getContractAndAddress,
    handleSelect,
    formVal,
    querySearchAsync,
    changeHandle,
    getTypeDialog,
    getEditVal,
  }
})

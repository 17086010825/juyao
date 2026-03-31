/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 09:05:08
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-29 16:02:31
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\store\typeDialog.ts
 * @Description: 摊销门店管理-选择门店/合同
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/shopRent'
import type { Ref } from 'vue'

export const useTyDiaStore = defineStore('tyDia', () => {
  const tyDiaState = reactive({
    tableData: [],
    visible: true,
    total: 0,
    current: 1,
    size: 10,
    shopData: [],
    subList: [],
    loading: false,
    input: '',
    faType: '',
    faData: {},
  })

  // 获取table列表
  const getList = () => {
    let request
    let obj
    obj = {
      current: tyDiaState.current,
      size: tyDiaState.size,
      oldId: tyDiaState.faData.changeShop.id,
      exchangeTime: tyDiaState.faData.time,
      contractCode: tyDiaState.input,
    }
    if (tyDiaState.faType === '门店信息') {
      request = api.getValidShop
    } else {
      request = api.getValidContract
    }
    request(obj).then((res) => {
      tyDiaState.loading = true
      tyDiaState.tableData = res.data || []
      tyDiaState.total = res.total
      res.data.forEach((i) => {
        i.list ? (i.hasChildren = true) : (i.hasChildren = false)
      })
      tyDiaState.loading = false
    })
  }
  // 查询
  const onSearch = () => {
    getList()
  }
  // 分页
  const handleCurrentChange = (e) => {
    tyDiaState.current = e
    getList()
  }

  return { tyDiaState, getList, onSearch, handleCurrentChange }
})

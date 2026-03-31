import { request } from './../../../../../api/shopRent';
/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-12-08 11:17:52
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 16:55:27
 * @FilePath: \juyao-business\src\views\personnel\setting\commissionRule\store\useCommissionRuleStore.ts
 * @Description: 提成规则配置
 */
import { ElMessageBox, ElMessage } from "element-plus"
import { defineStore } from 'pinia'
import * as api from '@/api/personnel'
import { useJump } from '@/hook'

export const useCommissionRuleStore = defineStore('commissionRule', () => {
  const { jumpQuery } = useJump()
  const dataDefault = () => {
    return {
      flagValid: null,
      size: 20,
      current: 1,
      ruleName: ''
    }
  }
  const commissionState = reactive({
    loading: false,
    total: 0,
    listQuery: dataDefault(),
    tableData: [],
  })

  const dialogState = reactive({
    visible: false,
    dialogInfo: {},
  })

  /* 初始化列表 */
  const getList = async () => {
    commissionState.loading = true
    const res = await api.wageRuleConfigsPage(commissionState.listQuery)
    commissionState.tableData = res.data
    commissionState.total = res.total
    commissionState.loading = false
    commissionState.tableData.forEach((i) => {
      i.sort = 0
    })
  }

  /* 搜索 */
  const search = () => {
    commissionState.listQuery.current = 1
    getList()
  }

  /* 重置 */
  const resetFun = () => {
    commissionState.listQuery = dataDefault()
    getList()
  }

  /* 查看提成规则 */
  const lookRule = (row) => {
    // views/personnel/setting/commissionRule/management/add.vue
    jumpQuery('ruleManagement', { jobId: row.jobId, dealType: row.dealType })
  }

  /* 新增提成规则 */
  const addClick = () => {
    dialogState.dialogInfo = { title: '新增' }
    dialogState.visible = true
  }

  /* 删除 */
  const deleteClick = (row) => {
    ElMessageBox.confirm(
      '是否删除该条数据? ',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
      .then(() => {
        api.wagePercentageRuleDelete(row.id, row.version).then(() => {
          ElMessage.success('删除成功')
          getList()
        })
      })
  }

  /* 启用禁用 */
  const openClose = (row, type) => {
    let request = type === 'open' ? api.wagePercentageRuleEnable : api.wagePercentageRuleNo
    const text = type === 'open' ? '启用' : '禁用'
    ElMessageBox.confirm(
      '是否' + text + '该条数据? ',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
      .then(() => {
        request(row.id, row.version).then(() => {
          ElMessage.success(text + '成功')
          getList()
        })
      })
  }




  /* 分页 */
  const handleCurrentChange = (current) => {
    commissionState.listQuery.current = current
    getList()
  }
  const sizeChange = (size) => {
    commissionState.listQuery.current = 1
    commissionState.listQuery.size = size
    getList()
  }

  return {
    commissionState,
    handleCurrentChange,
    sizeChange,
    addClick,
    search,
    resetFun,
    lookRule,
    getList,
    dialogState,
    deleteClick,
    openClose
  }
})

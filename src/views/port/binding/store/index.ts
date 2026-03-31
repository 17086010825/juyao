/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-14 08:41:17
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-14 14:07:48
 * @FilePath: \juyao-platform\src\views\port\binding\store\hook.ts
 * @Description: 绑定合同函数
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import { nextTick, onMounted, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import moment from 'moment'
import { useLoadingStore } from '@/store/modules/loading'
import * as api from '@/api/port'
export const binStore = defineStore('binStore', () => {
  const { handleLoading } = useLoadingStore()
  const dataNull = () => {
    return {
      size: 20,
      current: 1,
      bindType: '',
      endDate: '',
      userIdList: [],
      startDate: '',
      userId: '',
    }
  }
  const binState = reactive({
    moment,
    maxHeight: 0,
    tableData: [],
    showButton: true,
    bindStatus: '',
    listQuery: dataNull(),
    clearFlag: false,
    bindTypeEnum: [
      { code: 1, name: '借款' },
      { code: 2, name: '罚款' },
      { code: 3, name: '负工资' },
      { code: 4, name: '端口' },
      { code: 5, name: '工资合同' },
    ],
    total: 0,
    loading: false,
  })
  // 初始化数据
  const getList = () => {
    handleLoading(
      api
        .listPortBind({
          ...binState.listQuery,
          bindStatus: binState.bindStatus,
        })
        .then((res) => {
          if (res.code === 200) {
            binState.tableData = res.data.collection
            binState.total = res.data.total
          }
        }),
      binState,
      'loading'
    )
  }

  // 动态设置table最大高度
  const handleTableBoxMounted = (height: any) => {
    nextTick(() => {
      binState.maxHeight = height
    })
  }

  // 查询
  const search = () => {
    binState.listQuery.current = 1
    getList()
  }

  // 重置搜索条件
  const resetFun = () => {
    binState.listQuery = dataNull()
    nextTick(() => {
      binState.clearFlag = !binState.clearFlag
    })
    // this.dateFlag = true
    // this.deptFlag = true
    // this.$nextTick(() => {
    //   this.dateFlag = false
    //   this.deptFlag = false
    // })
  }

  // 当前页change
  const handleCurrentChange = (current: number) => {
    binState.listQuery.current = current
    getList()
  }

  // 解绑合同
  const unbound = (data) => {
    console.log(data)
    ElMessageBox.confirm('确定解绑合同?', '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      api.unbound({ id: data.id }).then((res) => {
        if (res.code === 200) {
          ElMessage.success('解绑成功')
          getList()
        }
      })
    })
  }

  // 分页change
  const handleSizeChange = (size: number) => {
    binState.listQuery.current = 1
    binState.listQuery.size = size
    getList()
  }

  return {
    binState,
    resetFun,
    search,
    getList,
    handleTableBoxMounted,
    handleCurrentChange,
    handleSizeChange,
    unbound,
  }
})

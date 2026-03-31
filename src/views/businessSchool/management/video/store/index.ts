/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-05 11:16:16
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-23 09:15:36
 * @FilePath: \juyao-business\src\views\businessSchool\management\video\store\index.ts
 * @Description: 视频素材管理
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import { nextTick, onMounted, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { useLoadingStore } from '@/store/modules/loading'
import { getHexAuth } from '@/utils/common'
import * as api from '@/api/businessSchool'
export const videoStore = defineStore('videoStore', () => {
  const { handleLoading } = useLoadingStore()
  const defaultSearchParams = () => {
    return {
      current: 1,
      videoName: '',
      uploadUserId: null,
      size: 10,
    }
  }

  const videoState = reactive({
    loading: false,
    maxHeight: null,
    search: {},
    tableData: [],
    tableDelete: [],
    addEdit: false,
    childTitle: '新增',
    type: 1, // 1:新增，2:编辑，3：预览，4：更换视频
    row: null, // 点击该行信息
    pagination: {},
    parameterData: defaultSearchParams(),
    total: 0,
    searchForm: {
      userIdList: [],
    },
    clearFlag: false,
  })
  // 获取列表
  const getList = async () => {
    console.log(videoState.parameterData)
    const res = await handleLoading(api.collegeVideoList(videoState.parameterData), videoState, 'loading')
    if (res.code === 200) {
      videoState.total = res.total || 0
      videoState.tableData = res.data || []
    }
  }
  // 动态设置table最大高度
  const handleTableBoxMounted = (height: any) => {
    nextTick(() => {
      videoState.maxHeight = height
    })
  }

  // 查询
  function handleSearch() {
    videoState.parameterData.current = 1
    videoState.parameterData.uploadUserId = videoState.searchForm.userIdList[2]
    getList()
  }

  // 重置reactive数据
  function handleReset() {
    Object.assign(videoState.parameterData, defaultSearchParams())
    Object.assign(videoState.searchForm, { userIdList: [] })
    videoState.clearFlag = true
    nextTick(() => {
      videoState.clearFlag = false
    })
  }

  // 新增
  const addClick = () => {
    videoState.addEdit = true
    videoState.type = 1
    videoState.childTitle = '新增视频'
  }
  // 新增，编辑，更换视频
  const videoClick = (row: any, type: number) => {
    videoState.addEdit = true
    videoState.row = type === 1 ? null : row
    switch (true) {
      case type === 1:
        videoState.type = 1
        videoState.childTitle = '新增视频'
        break
      case type === 2:
        videoState.type = 2
        videoState.childTitle = '编辑课程名称'
        break
      case type === 3:
        videoState.type = 3
        videoState.childTitle = '视频详情'
        break
      case type === 4:
        videoState.type = 4
        videoState.childTitle = '更换视频源'
        break
    }
  }

  // 删除
  const deleteClick = (row) => {
    ElMessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        api.collegeVideoBatchDelete(row).then((res) => {
          getList()
          ElMessage.success('删除成功!')
        })
      })
      .catch()
  }

  // 批量删除所选数据
  const handleSelectionChange = (e: any) => {
    videoState.tableDelete = e
  }

  // 批量删除
  const deleteMore = () => {
    const idArr = []
    videoState.tableDelete.forEach((i) => {
      idArr.push(i.id)
    })
    ElMessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        api.collegeVideoBatchAllDelete(idArr).then((res) => {
          ElMessage.success('删除成功!')
          getList()
        })
      })
      .catch()
  }
  // 当前页change
  const handleCurrentChange = (current: number) => {
    videoState.parameterData.current = current
    getList()
  }

  // 分页change
  const handleSizeChange = (size: number) => {
    videoState.parameterData.current = 1
    videoState.parameterData.size = size
    getList()
  }

  // 按钮权限
  const validateAuth = (type: string | number, auth: number) => {
    return getHexAuth(type, auth)
  }

  return {
    videoState,
    handleTableBoxMounted,
    handleCurrentChange,
    handleSizeChange,
    getList,
    addClick,
    handleSearch,
    handleReset,
    validateAuth,
    videoClick,
    deleteClick,
    deleteMore,
    handleSelectionChange,
  }
})

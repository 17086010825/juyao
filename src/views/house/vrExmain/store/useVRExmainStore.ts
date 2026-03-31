import { defineStore } from 'pinia'
import { useJump } from '@/hook'
import * as api from '@/api/house/otherApi'
import useEnum from '@/hook/useEnum'
import { ElMessage, ElMessageBox } from 'element-plus'
export const useVRExmainStore = defineStore('VRExmain', () => {
  const { jumpQuery } = useJump()
  const { initEnum, enumMap } = useEnum()
  const defaultData = () => {
    return {
      expectAreaCodes: [],
      villageName: '',
      houseTypes: '',
      codeDeal: '',
      regionCodes: [], //行政区
      areaCodes: [], //商圈
      userIds: [], //上传人数组
      deptIds: [], //上传部门数组
      enteringTimeList: [],
      villageCode: [], //小区code数组
      existence: '',
      vrUploadUserId: '', //上传人id
      vrUploadDeptId: '', //上传部门id
      checkStatus: null,
    }
  }
  const vrState = reactive({
    tableData: [],
    listQuery: defaultData(),
    loading: false,
    total: 0,
  })
  const searchParams = reactive({
    size: 20,
    current: 1,
    checkStatus: null,
    checkState: 99,
  })

  /* 初始化列表 */
  const getList = async () => {
    const res = await api.vrInfoList({ ...vrState.listQuery, ...searchParams })
    vrState.tableData = res.data || []
    vrState.total = res.total
  }

  /* 查询 */
  const onSearch = () => {
    searchParams.current = 1
    getList()
  }

  /* 重置 */
  const onReset = () => {
    vrState.listQuery = defaultData()
    getList()
  }

  /* 审核 */
  const examine = (row) => {
    const type = row.floor ? 'more' : 'single'
    if (row.floor) {
      // views/house/vrExmain/components/moreFloor.vue
      jumpQuery('moreFloor', {
        type,
        vrUrl: row.vrUrl,
        planUrl: row.planUrl,
      })
    } else {
      // views/house/vrExmain/Preview.vue
      jumpQuery('examineVR', {
        type,
        vrUrl: row.vrUrl,
        planUrl: row.planUrl,
      })
    }
  }

  /* 预览 */
  const preview = (row) => {
    const type = row.floor ? 'more' : 'single'
    const dialogType = 'preview'
    // views/house/vrExmain/Preview.vue
    const query = row.floor
      ? {
        type: 'more',
        floorList: JSON.stringify(vrState.tableData as any),
        clickFloor: row.floorNum,
        showFloor: true as any,
      }
      : {
        dialogType,
        type,
        vrUrl: row.vrUrl,
        planUrl: row.planUrl,
      }
    jumpQuery('examineVR', query)
  }

  /* 获取行政区商圈id*/
  const handleRegion = (e) => {
    const len = e.length
    vrState.listQuery.regionCodes = [e[0]]
    if (len > 1) {
      vrState.listQuery.areaCodes = [e[1]]
    }
  }

  /* 隐藏，取消隐藏 */
  const hideClick = (type, row) => {
    const text = type === 'hide' ? '确认隐藏？' : '确认取消隐藏？'
    ElMessageBox.confirm(text, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      ElMessage({
        type: 'success',
        message: 'Delete completed',
      })
    })
  }

  /* 删除 */
  const deleteClick = (row) => {
    ElMessageBox.confirm('确认取消？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      ElMessage({
        type: 'success',
        message: 'Delete completed',
      })
    })
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    searchParams.current = current
    getList()
  }
  const sizeChange = (size) => {
    searchParams.current = 1
    searchParams.size = size
    getList()
  }

  /* 获取上传人id */
  watch(
    () => vrState.listQuery.userIds,
    (nVal) => {
      const len = nVal.length
      vrState.listQuery.vrUploadUserId = nVal[len - 1]
    }
  )
  /* 获取上传人id */
  watch(
    () => vrState.listQuery.deptIds,
    (nVal) => {
      const len = nVal.length
      vrState.listQuery.vrUploadDeptId = nVal[len - 1]
    }
  )
  /* 获取小区code */
  watch(
    () => vrState.listQuery.villageCode,
    (nVal) => {
      const len = nVal.length
    }
  )
  // 监听审核状态
  watch(
    () => searchParams.checkState,
    (nVal) => {
      searchParams.checkStatus = nVal === 99 ? null : nVal
      getList()
    }
  )
  return {
    vrState,
    searchParams,
    handleCurrentChange,
    sizeChange,
    onSearch,
    onReset,
    examine,
    preview,
    hideClick,
    deleteClick,
    getList,
    initEnum,
    enumMap,
    handleRegion,
  }
})



// 批量转移
import { ElMessage } from 'element-plus'
import { defineStore } from 'pinia'
import * as api from '@/api/businessSchool'
export const moveClassStore = defineStore('moveClass', () => {
  const defaultData = () => {
    return {
      courseName: '',
      subModuleId: '',
      moduleId: '',
      moduleList: [],//模块名称
    }
  }
  const classState = reactive({
    visible: true,
    searchParams: defaultData(),
    total: 0,
    tableData: []
  })
  const enumObj = reactive({
    moduleOptions: [],
    props: {
      children: 'children',
      value: 'id',
      label: 'moduleName',
      checkStrictly: true
    }
  })
  const page = reactive({
    size: 20,
    current: 1,
    flagZfb: 0
  })
  const dialogState = reactive({
    moveClass: false,
    tableMove: []
  })

  // 初始化列表
  const getList = async () => {
    const res = await api.courseManagementList({ ...classState.searchParams, ...page })
    classState.total = res.total || 0
    classState.tableData = res.data || []
  }
  // 获取模块列表
  const getModuleOptions = () => {
    api.collegeModuleEnumList().then((res) => {
      enumObj.moduleOptions = res.data
    })
  }
  // 批量转移
  const handleSelectionChange = (e) => {
    dialogState.tableMove = []
    e.forEach(i => {
      dialogState.tableMove.push(i.id)
    });
  }
  // 批量转移点击
  const moveMore = () => {
    if (dialogState.tableMove.length === 0) {
      ElMessage.error('请选择课程')
      return
    }
    dialogState.moveClass = true
  }
  // 查询
  const onSearch = () => {
    page.current = 1
    getList()
  }
  // 重置
  const onReset = () => {
    classState.searchParams = defaultData()
    getList()
  }
  // 分页查询
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const handleSizeChange = (size) => {
    page.current = 1
    page.size = size
    getList()
  }
  // 模块搜索
  watch(() => classState.searchParams.moduleList, (nVal) => {
    const len = nVal.length
    if (len == 1) {
      classState.searchParams.moduleId = nVal[0]
    } else {
      classState.searchParams.moduleId = nVal[0]
      classState.searchParams.subModuleId = nVal[1]
    }
  })
  return {
    classState,
    page,
    handleCurrentChange,
    handleSizeChange,
    onSearch,
    onReset,
    enumObj,
    handleSelectionChange,
    moveMore,
    dialogState,
    getList,
    getModuleOptions
  }
})
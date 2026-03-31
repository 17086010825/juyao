/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-07 09:16:34
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-22 09:07:55
 * @FilePath: \juyao-business\src\views\businessSchool\management\lessonList\store\index.ts
 * @Description: 课程管理函数
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import { defineStore } from 'pinia'
import { useLoadingStore } from '@/store/modules/loading'
import { getHexAuth } from '@/utils/common'
import { useRouter } from 'vue-router'
import * as api from '@/api/businessSchool'
export const manageStore = defineStore('manageStore', () => {
  const { handleLoading } = useLoadingStore()
  const router = useRouter()
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      flagZfb: null,
      courseName: '',
      classify: '',
      moduleId: '',//主模块
      subModuleId: '',//子模块
      lecturerUserName: '',
      flagTask: '',
      uploadDates: [],
      moduleList: [],//模块列表
    }
  }

  const manageState = reactive({
    search: defaultSearchParams(),
    upTime: '',
    total: 1,
    enumObj: {
      moduleOptions: [],
      iftestList: [
        { code: 1, value: '是' },
        { code: 0, value: '否' },
      ],
      lecturerNameList: [], // 讲师列表
      props: {
        children: 'children',
        value: 'id',
        label: 'moduleName',
        checkStrictly: true
      }
    },
    tableData: [],
    tableHeight: null,
    tableMove: [],
    tableLoading: false,
    addEdit: false,
    type: 1, // 1:新增，2：修改
    childTitle: '',
    moveClass: false,//课程转移dialog
    learnPeople: false,//学习人群dialog
    learnPeopleInfo: {},
    classInfo: {
      id: 0,
      version: 0,
      type: '',
    },
    loading: false,
  })
  // 获取列表
  const getList = async () => {
    const res = await handleLoading(api.courseManagementList(manageState.search), manageState, 'loading')
    if (res.code === 200) {
      manageState.total = res.total || 0
      manageState.tableData = res.data || []
    }
  }

  // 获取模块列表
  const getModuleOptions = () => {
    api.collegeModuleEnumList().then((res) => {
      manageState.enumObj.moduleOptions = res.data
    })
  }

  // 学习人群
  const learn = (row) => {
    manageState.learnPeople = true
    manageState.classInfo.id = row.id
    manageState.learnPeopleInfo = {
      id: row.id,
      version: row.version,
      learnType: row.learnType
    }
  }

  // 上架&&下架&&热推&&删除
  const operation = (row: any, type: number) => {
    const typeEnum = {
      1: {
        name: '上架',
        fn: api.courseManagementPutUp,
      },
      2: {
        name: '下架',
        fn: api.courseManagementPutDown,
      },
      3: {
        name: '删除',
        fn: api.courseManagementDelete,
      },
      4: {
        name: '热推',
        fn: api.courseManagementHot,
      },
      5: {
        name: '取消热推',
        fn: api.courseManagementCancelHot,
      },
    }

    ElMessageBox.confirm(`是否${typeEnum[type].name}该课程`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        typeEnum[type].fn(row).then((res: any) => {
          if (res.code === 200) {
            ElMessage.success(`${typeEnum[type].name}成功`)
            getList()
          } else {
            ElMessage.error(res.message)
          }
        })
      })
      .catch()
  }

  // 搜索
  const handleSearch = () => {
    manageState.search.current = 1
    getList()
  }

  // 重置
  const handleReset = () => {
    manageState.search = defaultSearchParams()
    getList()
  }

  // 新增&&编辑
  const addEditClick = (type, row?: any) => {
    manageState.addEdit = true
    manageState.classInfo.id = type === 'add' ? null : row.id
    manageState.classInfo.version = type === 'add' ? 0 : row.version
    manageState.classInfo.type = type
  }

  // 当前页change
  const handleCurrentChange = (current: number) => {
    manageState.search.current = current
    getList()
  }

  // 分页change
  const handleSizeChange = (size: number) => {
    manageState.search.current = 1
    manageState.search.size = size
    getList()
  }


  // 模块搜索
  watch(() => manageState.search.moduleList, (nVal) => {
    const len = nVal.length
    if (len == 1) {
      manageState.search.moduleId = nVal[0]
    } else {
      manageState.search.moduleId = nVal[0]
      manageState.search.subModuleId = nVal[1]
    }
  })
  return {
    manageState,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    addEditClick,
    getList,
    getModuleOptions,
    operation,
    learn
  }
})

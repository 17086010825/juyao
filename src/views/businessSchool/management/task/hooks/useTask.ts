import { DialogType } from './../../../../repertory/setting/supplier/hooks/Supplier.d';
/*
 * @Author: bowen
 * @Date: 2022-09-05 10:14:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-15 15:43:27
 * @Description: 轮播图hook
 */

import { reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

import {
  collegeModuleEnumList,
  collegeTaskDelete,
  collegeTaskList,
  collegeModulePublish
} from '@/api/businessSchool'

const useSwiper = () => {
  const defaultData = () => {
    return {
      courseName: null,
      dates: null,
      moduleId: null,
      flagZfb: null,
      subModuleId: null,
      moduleList: [],//模块
    }
  }
  const page = reactive({
    size: 20,
    current: 1
  })
  const data = ref([])
  const total = ref(0)
  const enumObj = reactive({
    moduleOptions: [],
    iftestList: [
      { code: 1, value: '是' },
      { code: 2, value: '否' },
    ],
    props: {
      children: 'children',
      value: 'id',
      label: 'moduleName',
      checkStrictly: true
    }
  })
  const taskInfo = reactive({
    details: null,
    id: null,
  })
  const search = ref(defaultData())
  const dialogType = ref('')

  const get = async () => {
    const res = await collegeTaskList({ ...search.value, ...page })
    data.value = res.data
    total.value = res.total
  }
  // 获取模块
  const getFatherModule = () => {
    collegeModuleEnumList().then((res) => {
      enumObj.moduleOptions = res.data
    })
  }
  // 新增编辑
  const editOrAdd = (row) => {
    taskInfo.details = false
    if (row) {
      taskInfo.id = row.id
      taskInfo.details = false
    } else {
      taskInfo.id = null
    }
  }
  // 删除
  const deleteRow = (row) => {
    ElMessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        collegeTaskDelete({ id: row.id }).then((res: any) => {
          if (res.code === 200) {
            ElMessage.success('删除成功')
            get()
          } else {
            ElMessage.error(res.message)
          }
        })
      })
      .catch()
  }
  // 发布
  const toPush = (row) => {
    ElMessageBox.confirm('确定发布课程?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        collegeModulePublish({ id: row.id, version: row.version }).then(() => {
          ElMessage.success('发布成功')
          get()
        })
      })

  }
  return {
    data,
    total,
    search,
    enumObj,
    taskInfo,
    getData: get,
    editOrAdd,
    deleteRow,
    defaultData,
    getFatherModule,
    page,
    toPush,
    dialogType
  }
}

export default useSwiper

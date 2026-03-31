/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-06 10:25:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-13 13:04:05
 * @FilePath: \juyao-platform\src\views\businessSchool\management\classType\store\hook.ts
 * @Description: 课程分类函数
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { useLoadingStore } from '@/store/modules/loading'
import * as api from '@/api/businessSchool'
export const typeStore = defineStore('typeStore', () => {
  const { handleLoading } = useLoadingStore()
  const typeState = reactive({
    tabList: [
      { name: '经纪人学堂' },
      { name: '管理课堂' },
      { name: '一手房课堂' },
      { name: '金融课堂' },
      { name: '端口课堂' },
    ], // tab菜单栏
    tableData: [], // 右侧模块信息
    addEdit: false, // 新增dialog
    title: '', // 新增，修改标题
    type: 1, // 1:新增，2:修改
    moduleChildInfo: {
      type: 1,
      moduleName: '经纪人学堂',
    },
    // 模块信息
    id: null, // 模块id
    tableLoading: false,
    editData: {},
  })

  // 获取子模块
  const getList = async () => {
    handleLoading(api.collegeModuleList(), typeState, 'tableLoading').then((res: any) => {
      console.log('🚀 ~ file: index.ts:40 ~ handleLoading ~ res:', res)
      if (res.code === 200) {
        typeState.tableData = res.data || []
      }
    })
  }

  // tab切换
  const tabClick = (e: any) => {
    typeState.moduleChildInfo = {
      type: Number(e.index) + 1,
      moduleName: e.label,
    }
    getList()
  }

  // 修改&&新增
  const addNewOnSet = (row: any, type?: 'children') => {
    if (type === 'children') {
      typeState.addEdit = true
      typeState.title = '新增'
      typeState.type = 1
      typeState.id = row.id
      return
    }
    if (row) {
      typeState.addEdit = true
      typeState.title = '修改'
      typeState.type = 2
      typeState.id = row.id
      typeState.editData = row
    } else {
      typeState.addEdit = true
      typeState.title = '新增'
      typeState.type = 1
      typeState.id = null
    }
  }

  // 删除
  const deleteModule = (row: any) => {
    ElMessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        api.collegeModuleDelete(row).then((res: any) => {
          if (res.code === 200) {
            ElMessage.success('删除成功!')
            getList()
          }
        })
      })
      .catch()
  }
  return {
    typeState,
    tabClick,
    addNewOnSet,
    getList,
    deleteModule,
  }
})

/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-08 13:11:46
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 10:26:34
 * @FilePath: \juyao-business\src\views\businessSchool\management\lessonList\store\classAdd.ts
 * @Description: 新增课程函数
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import { defineStore } from 'pinia'
import { manageStore } from './index'
import { getTreeNodePath } from '@/utils/utils'
import { useRoute } from 'vue-router'
import type { FormInstance } from 'element-plus'
import * as api from '@/api/businessSchool'
export const classAddStore = defineStore('classAddStore', () => {
  const { manageState, getList } = manageStore()
  const route = useRoute()
  // const valiIcon = (rule, value, callback) => {
  //   if (!(classAddState.form.imgList.length) > 0) {
  //     callback(new Error('请上传分类图'))
  //   } else {
  //     callback()
  //   }
  // }
  const { proxy } = getCurrentInstance() as any
  const formValue = () => {
    return {
      imgList: [],
      courseName: '',
      courseIntro: '',
      learnType: null,
      moduleId: null,
      subModuleId: null,
      lecturerUserId: null,//讲师id
      lecturerUserName: null,//讲师id
      lecturerIds: [],
      detailVOList: [], // 被选章节列表
      crowdVOList: [],//选择部门及人员数组(提交)
      operateStatus: null,
      coverUrl: '',
      id: manageState.classInfo.id || null
    }
  }
  const classAddState = reactive({
    form: formValue(),
    visible: true,
    classType: {
      classTypeOneList: [],
      classTypeTwoList: [],
      lecturerNameList: [],
    },
    selectPeopleList: [], // 部门及人员选择列表
    peopleTree: [],//部门及人员树
    lecturerUserTree: [],//讲师树
    showAllClass: false,
    tableLoading: false,
    showChangeName: false,//课节重命名弹窗
    changeName: '',//修改课节名字
    changeRow: {
      courseDetailId: '',
    }, // 修改数据信息
  })

  // 初始化数据
  const getClassList = async () => {
    await api.courseManagementEditShow({ id: manageState.classInfo.id }).then((res: any) => {
      classAddState.form = res.data
      console.log("🚀 ~ file: classAdd.ts:69 ~ awaitapi.courseManagementEditShow ~初始化 classAddState.form:", classAddState.form.crowdVOList)
      classAddState.form.imgList = [res.data.coverUrl]
      // 存储编辑反显数据
      const json = JSON.stringify(classAddState.form.crowdVOList)
      sessionStorage.setItem('crowdVOListOld', json)
    })
  }

  // 获取模块列表&&获取职位列表
  const getModuleOptions = async () => {
    await api.collegeModuleList().then((res) => {
      classAddState.classType.classTypeOneList = res.data ? res.data : []
      // 编辑获取子数组
      if (manageState.classInfo.id) {
        classAddState.classType.classTypeOneList.forEach((item) => {
          if (item.id === classAddState.form.moduleId) {
            classAddState.classType.classTypeTwoList = item.children
          }
        })
      }
    })
  }

  // 清除部门
  const eliminateDepartment = () => {
    classAddState.selectPeopleList = [] // 清空选择列表
    classAddState.form.crowdVOList = []
  }


  // 富文本
  const getMsg = (e: string) => {
    classAddState.form.courseIntro = e
  }

  // 添加章节
  const addClass = () => {
    classAddState.showAllClass = true
  }

  // 取消重命名
  const cancelchange = () => {
    classAddState.showChangeName = false
  }

  // 确定修改课节名称
  const changeSubmit = () => {
    classAddState.form.detailVOList.forEach((i) => {
      if (i.id === classAddState.changeRow.id) {
        i.lessonsName = classAddState.changeName
      }
    })
    classAddState.showChangeName = false
  }

  // 重命名
  const editClassName = (row: any) => {
    classAddState.showChangeName = true
    classAddState.changeRow = row
    classAddState.changeName = row.lessonsName
  }

  // 上移&&下移
  const toUpDown = (index, row, type) => {
    if (type === 1) {
      const upData = classAddState.form.detailVOList[index - 1]
      classAddState.form.detailVOList.splice(index - 1, 1)
      classAddState.form.detailVOList.splice(index, 0, upData)
    } else if (type === 2) {
      const downData = classAddState.form.detailVOList[index + 1]
      classAddState.form.detailVOList.splice(index + 1, 1)
      classAddState.form.detailVOList.splice(index, 0, downData)
    }
  }

  // 删除章节课程
  const deleteChapter = (row) => {
    classAddState.form.detailVOList.forEach((i, index) => {
      if (i.courseDetailId === row.courseDetailId) {
        classAddState.form.detailVOList.splice(index, 1)
      }
    })
  }

  // 提交
  const onSubmit = (formEl: FormInstance | undefined) => {
    classAddState.form.coverUrl = classAddState.form.imgList[0]
    classAddState.form.detailVOList.forEach((i, index) => {
      i.ord = index
    })
    formEl.validate((valid, fields) => {
      if (valid) {
        const text = manageState.classInfo.id ? '修改' : '新增'
        let request = manageState.classInfo.id ? api.courseManagementUpdate : api.courseManagementAdd
        request(classAddState.form).then((res) => {
          ElMessage.success(`${text}成功`)
          manageState.addEdit = false
          getList()
        })
      }
    })
  }

  // 新增&&编辑dialog关闭
  const onCancel = () => {
    manageState.addEdit = false
  }
  // 上传图
  const handleUpload = (e: any) => {
    classAddState.form.imgList = e
    classAddState.form.coverUrl = e
  }

  //获取讲师人员树&&人员回显
  const handlePeopleSearchReady = (tree) => {
    setTimeout(() => {
      if (classAddState.form.lecturerUserId) {
        const path = getTreeNodePath(tree, classAddState.form.lecturerUserId, 'id')
        classAddState.form.lecturerIds = path
      }
    }, 100)


    classAddState.lecturerUserTree = tree
  }

  // 获取人员及部门所有树
  const getTree = (tree) => {
    classAddState.peopleTree = tree
    setTimeout(() => {
      classAddState.selectPeopleList = []
      if (manageState.classInfo.id) {
        classAddState.form.crowdVOList?.forEach(i => {
          const path = getTreeNodePath(tree, i.targetId, 'id')
          classAddState.selectPeopleList.push(path)
        })
      }
    }, 100)

    // 
  }
  // 递归获取部门或人员名字(公共)
  const getTreeName = (list, id) => {
    // console.log("🚀 ~ file: classAdd.ts:218 ~ getTreeName ~ list, id:", list, id)
    for (let i = 0; i < list.length; i++) {
      const a = list[i]
      if (a.id === id) {
        const obj = {
          type: a.children?.length ? 2 : 3,
          targetId: id,
          targetName: a.deptName,
          version: manageState.classInfo.id ? manageState.classInfo.version : 0
        }
        return obj
      } else {
        if (a.children && a.children.length > 0) {
          const res = getTreeName(a.children, id)
          if (res) {
            return res
          }
        }
      }
    }
  }
  watchEffect(() => {

  })
  // 展示部门，并获取提交数组
  watch(() => classAddState.selectPeopleList, (nVal) => {
    classAddState.form.crowdVOList = []
    const crowdVOListOld = JSON.parse(sessionStorage.getItem('crowdVOListOld'))
    nVal.forEach(i => {
      console.log()
      const deptObj = getTreeName(classAddState.peopleTree, i[i.length - 1])
      classAddState.form.crowdVOList.push(deptObj)
    })

  })
  // 获取讲师姓名
  watch(() => classAddState.form.lecturerIds, (nVal) => {
    console.log("🚀 ~ file: classAdd.ts:250 ~ watch ~ nVal:", nVal)
    if (nVal) {
      const deptObj = getTreeName(classAddState.lecturerUserTree, nVal[nVal.length - 1])
      console.log("🚀 ~ file: classAdd.ts:254 ~ watch ~ deptObj:", deptObj)
      classAddState.form.lecturerUserName = deptObj?.targetName
    }
  })
  // 根据点击主模块获取子模块列表
  watch(() => classAddState.form.moduleId, (nVal) => {

    classAddState.classType.classTypeOneList.forEach((item) => {
      if (item.id === nVal) {
        classAddState.form.subModuleId = ''
        classAddState.classType.classTypeTwoList = item.children
      }
    })
  })

  return {
    classAddState,
    onCancel,
    eliminateDepartment,
    getMsg,
    addClass,
    cancelchange,
    changeSubmit,
    onSubmit,
    handleUpload,
    getClassList,
    getModuleOptions,
    formValue,
    editClassName,
    toUpDown,
    deleteChapter,
    getTree,
    handlePeopleSearchReady
  }
})

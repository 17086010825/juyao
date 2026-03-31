

import { defineStore } from 'pinia'
import { ElMessageBox, ElMessage } from 'element-plus'
import * as api from "@/api/personnel"
import useDialog from '@/hook/useDialog'

export const useResumePoolStore = defineStore('pool', () => {
  const { dialog, openDialog, closeDialog } = useDialog()
  const defaultData = () => {
    return {
      userNick: '',
      deptList: [],//应聘岗位
      jobIds: '',//应聘岗位(提交)，逗号分割
      grade: '',
      AGE: '',//年龄区间
      status: '',
      educationType: '',//学历
      ageType: '',
      ageSectionVO: {
        min: '',
        max: ''
      }
    }
  }
  const poolState = reactive({
    tableData: [],
    total: 0,
    searchParams: defaultData()
  })
  const page = reactive({
    size: 20,
    current: 1
  })
  // 获取列表
  const getList = async () => {
    const res = await api.resumePage({ ...poolState.searchParams, ...page })
    poolState.tableData = res.data
    poolState.total = res.total
    console.log("🚀 ~ file: useResumePoolStore.ts:33 ~ getList ~ res:", res)
  }

  // 修改状态
  const changeState = (row) => {
    console.log("🚀 ~ file: useResumePoolStore.ts:44 ~ changeState ~ row:", row)
    let request
    if (row.status === 1) {
      request = api.makeInvalid(row.id, row.version)
    } else if (row.status === 0) {
      request = api.makeValid(row.id, row.version)
    }
    request.then(res => {
      ElMessage.success('设置成功')
      getList()
    })
  }



  // 查询
  const onSearch = () => {
    page.current = 1
    getList()
  }
  // 重置
  const resetFun = () => {
    poolState.searchParams = defaultData()
  }

  //删除
  const deleteClick = (row) => {
    ElMessageBox.confirm(
      '是否确认删除该条数据?',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
      .then(() => {
        api.resumeDelete(row.id, row.version).then(() => {
          ElMessage.success('删除成功')
          getList()
        })
      })
  }

  // 写回访
  const returnVisit = (form) => {
    api.writeFollow(form.resumeId, form).then(() => {
      ElMessage.success('新增回访成功')
      getList()
      dialog['VisitReturnDialog'] = false
    })
  }
  // 编辑，新增
  const EditSubmit = (form) => {
    console.log("🚀 ~ file: useResumePoolStore.ts:99 ~ EditSubmit ~ form:", form)
    let request = form.id
      ? api.resumeEdit(form.id, form.version, form)
      : api.resumeAdd(form)
    const text = form.id ? '编辑' : '新增'
    request.then(() => {
      ElMessage.success(text + '成功')
      dialog['addEditDialog'] = false
      getList()
    })
  }

  // 年龄搜索
  function handleIntervalChange(row, type) {
    poolState.searchParams.ageType = row.code
    poolState.searchParams.ageSectionVO = { min: row.min, max: row.max }
    poolState.searchParams.AGE = row.code ? row.codeName : row.mixName
  }
  // 分页
  const handleCurrentChange = (current) => {
    page.current = current
    page.size = 1
  }
  const sizeChange = (size) => {
    page.size = size
  }

  // 应聘岗位搜索
  watch(() => poolState.searchParams.deptList, (nVal) => {
    console.log("🚀 ~ file: useResumePoolStore.ts:78 ~ watch ~ nVal:", nVal)
    let arr = []
    nVal.forEach(i => {
      const len = i.length
      arr.push(i[len - 1])
    })
    poolState.searchParams.jobIds = arr.join(',')

  })
  return {
    poolState,
    page,
    handleIntervalChange,
    handleCurrentChange,
    sizeChange,
    onSearch,
    resetFun,
    deleteClick,
    getList,
    returnVisit,
    dialog, openDialog, closeDialog,
    changeState,
    EditSubmit
  }
})
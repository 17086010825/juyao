import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from "element-plus"
import { downloadImage } from '@/utils/utils'
import * as api from '@/api/personnel'
import useDialog from '@/hook/useDialog'
import { useRouter } from "vue-router"
export const useResumDetailStore = defineStore('poolDetail', () => {
  const { dialog, openDialog, closeDialog } = useDialog()
  const router = useRouter()
  const detailState = reactive({
    id: '',
    version: 0,
    visitList: [],
    fileList: [],
    info: {},
    haveContact: false,//是否查看 
  })
  // 获取修改反显数据
  const getEditData = async () => {
    const res = await api.resumeEditLook(detailState.id)
    detailState.info = res.data
  }

  // 查询回访记录
  const getFollowList = async () => {
    const res = await api.followList(detailState.id)
    detailState.visitList = res.data
  }

  // 修改状态
  const changeState = () => {
    if (detailState.info.id) {
      let request
      if (detailState.info.status === 1) {
        request = api.makeInvalid(detailState.id, detailState.info.version)
      } else if (detailState.info.status === 0) {
        request = api.makeValid(detailState.id, detailState.info.version)
      }
      request.then(res => {
        ElMessage.success('设置成功')
        getEditData()
      })
    }

  }

  // 写回访
  const returnVisit = (form) => {
    api.writeFollow(detailState.id, form).then(() => {
      ElMessage.success('新增回访成功')
      getFollowList()
      dialog['VisitReturnDialog'] = false
    })
  }
  // 编辑，新增
  const EditSubmit = (form) => {
    api.resumeEdit(form.id, form.version, form).then(() => {
      ElMessage.success('编辑成功')
      dialog['addEditDialog'] = false
      getEditData()
    })
  }
  //删除
  const deleteClick = () => {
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
        api.resumeDelete(detailState.id, detailState.version).then(() => {
          ElMessage.success('删除成功')
          router.push('/personnel/biographical/resumePool/index')
        })
      })
  }

  //预览附件
  const openFile = (path) => {
    window.open(path, '_blank')
  }
  // 上传附件
  const handleUpload = (file) => {
    if (file[0].url) {
      const obj = {
        version: detailState.version,
        annexName: file[0].name,
        annexUrl: file[0].url
      }
      api.addAnnex(detailState.id, obj).then(() => {
        ElMessage.success('上传成功')
        getEditData()
      })
    }

  }
  // 下载
  const downLoad = (item) => {
    const suffix = item.annexUrl.substring(item.annexUrl.lastIndexOf(".") + 1)
    downloadImage(item.annexUrl, `${item.annexName}.${suffix}`)
  }
  return {
    detailState,
    openFile,
    handleUpload,
    downLoad,
    getEditData,
    changeState,
    getFollowList,
    returnVisit,
    dialog, openDialog, closeDialog,
    EditSubmit,
    deleteClick,
  }
})
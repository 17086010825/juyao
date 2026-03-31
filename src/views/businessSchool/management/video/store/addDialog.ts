/*
 * @Description: Do not edit
 * @Date: 2023-03-09 10:40:29
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-27 16:08:43
 * @FilePath: \juyao-business\src\views\businessSchool\management\video\store\addDialog.ts
 */
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import * as api from '@/api/businessSchool'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useLoadingStore } from '@/store/modules/loading'
import { videoStore } from './index'
import type { FormInstance } from 'element-plus'
export const viAddStore = defineStore('viAddStore', () => {
  const { videoState, getList } = videoStore()
  const { handleLoading } = useLoadingStore()
  const viAddState = reactive({
    visible: true,
    form: {
      videoName: '',
      videoUrl: '',
    },
    upload: false,
    progress: 0,
    fileInfo: {
      videoName: '',
      videoUrl: '',
      videoDuration: '',
      originalName: '',//视频原名称
    }, // 上传视频返回信息
    subLoading: false,
  })

  // 修改回显
  const getEditRow = async () => {
    const res = await api.getCollegeVideo({ id: videoState.row.id })
    viAddState.form = res.data
    viAddState.fileInfo.videoUrl = res.data.videoUrl
    viAddState.fileInfo.originalName = res.data.originalName
  }

  // 提交
  const onSubmit = (formEl: FormInstance | undefined) => {
    formEl.validate(async (valid, fields) => {
      if (valid) {
        console.log(viAddState.form, viAddState.fileInfo)
        const formData = new FormData()
        let str = ''
        switch (videoState.type) {

          case 1:
            await api.collegeVideoSave(viAddState.fileInfo)
            str = '新增'
            break
          case 2:
            await api.collegeVideoEdit({ ...viAddState.form, id: viAddState.form.id, vrsion: viAddState.form.version })
            str = '编辑'
            break
          case 4:
            await api.collegeVideoEdit({ ...viAddState.form, ...viAddState.fileInfo, id: viAddState.form.id, vrsion: viAddState.form.version })
            str = '更换视频源'
            break
        }
        ElMessage.success(str + '成功')
        videoState.addEdit = false
        getList()
      }
    })
  }

  // 获取视频的地址
  const getUrl = (data) => {
    nextTick(() => {
      const obj = {
        videoName: viAddState.form.videoName,
        originalName: data.file.name,
        videoUrl: data.url,
        videoDuration: data.file.duration
      }
      viAddState.fileInfo = obj
      console.log("🚀 ~ file: addDialog.ts:74 ~ getUrl ~ data:", viAddState.fileInfo, data.file)
    })


  }
  // 关闭dialog
  const onCancel = () => {
    videoState.addEdit = false
  }
  // 获取课程名称
  watch(() => viAddState.form.videoName, (nVal) => {
    viAddState.fileInfo.videoName = nVal
  })

  return {
    viAddState,
    onCancel,
    onSubmit,
    getUrl,
    getEditRow
  }
})

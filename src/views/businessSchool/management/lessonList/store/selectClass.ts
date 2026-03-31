/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-09 09:15:29
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 16:15:45
 * @FilePath: \juyao-business\src\views\businessSchool\management\lessonList\store\selectClass.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineStore } from 'pinia'
import { classAddStore } from './classAdd'
import { manageStore } from './index'
export const selectStore = defineStore('selectStore', () => {
  const store = classAddStore()
  const { manageState } = manageStore()
  const selectState = reactive({
    showAllClass: true,
    form: {
      videoName: '',
    },
    visible: true,
    tableData: [], // 显示列表搜索显示数据
    tableLoading: false,
    tableHeight: null,
    lookVideo: false,
    oldData: [], // 显示列表总体数据
    chilidList: [],
    selectClassList: [], // 选择课节数组
    localUrl: '',
    maxHeight: null,
  })

  // 全选
  const handleSelectAll = (rows) => {
    store.classAddState.form.detailVOList = []
    rows.forEach(i => {
      const obj = {
        version: manageState.classInfo.version,
        lessonsVideoId: i.id,
        lessonsName: i.videoName,
        videoDuration: i.videoDuration
      }
      store.classAddState.form.detailVOList.push(obj)
    });
  }

  // 选择章节
  const handleSelectionChange = (rows: any, row: any) => {
    console.log("🚀 ~ file: selectClass.ts:34 ~ handleSelectionChange ~ rows:", rows, row)
    store.classAddState.form.detailVOList = []
    rows.forEach(i => {
      const obj = {
        version: manageState.classInfo.version,
        lessonsVideoId: i.id,
        lessonsName: i.videoName,
        videoDuration: i.videoDuration
      }
      store.classAddState.form.detailVOList.push(obj)
    });
    // if (selected) {
    //   rows.length &&
    //     rows.forEach((i) => {
    //       if (selectState.selectClassList.length > 0) {
    //         selectState.selectClassList.forEach((j) => {
    //           if (i.courseDetailId !== j.courseDetailId) {
    //             selectState.selectClassList.push(i)
    //           }
    //         })
    //       } else {
    //         selectState.selectClassList.push(i)
    //       }
    //     })
    // } else {
    //   selectState.selectClassList.forEach((i, index) => {
    //     if (i.courseDetailId === row.courseDetailId) {
    //       selectState.selectClassList.splice(index, 1)
    //     }
    //   })
    // }
  }

  // 预览视频
  const previewVideo = (row: any) => {
    selectState.lookVideo = true
    selectState.localUrl = `http://39.96.75.98:8888/3911${row.localUrl}`
  }
  // 关闭预览
  const onCancel = () => {
    selectState.lookVideo = false
  }

  const chapterSubmit = () => {
    selectState.showAllClass = false
    store.classAddState.showAllClass = false
    // getSelectList(selectState.selectClassList)
  }

  // 被选章节课程
  const getSelectList = (val: any) => {
    store.classAddState.form.detailVOList = []
    // const arr = Array.from(new Set(val))
    val.forEach(i => {
      // console.log("🚀 ~ file: selectClass.ts:78 ~ arr.forEach ~ index:", index)
      store.classAddState.form.detailVOList.push(i)
    })

    // store.classAddState.form.detailVOList = Array.from(new Set(val))
    if (manageState.classInfo.id) {
      store.classAddState.form.detailVOList.forEach((i) => {
        i.courseId = manageState.classInfo.id
      })
    }
  }

  // 关闭选择章节
  const cancel1 = () => {
    store.classAddState.showAllClass = false
  }
  return {
    selectState,
    cancel1,
    handleSelectionChange,
    previewVideo,
    onCancel,
    chapterSubmit,
    handleSelectAll
  }
})

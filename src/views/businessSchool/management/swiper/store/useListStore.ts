/*
 * @Author: bowen
 * @Date: 2023-03-10 13:44:08
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 14:15:19
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'

import {
  collegeBannerDelete,
  collegeBannerDisable,
  collegeBannerEnable,
  collegeBannerList,
  collegeBannerMove,
} from '@/api/businessSchool'

export const useListStore = defineStore('schoolSwiper', () => {
  const data = ref([])
  const loading = ref(false)

  const get = async () => {
    loading.value = true
    const res = await collegeBannerList()
    if (res.code == 200) {
      data.value = res.data
      loading.value = false
    }
  }
  // 禁用&&启用
  const stopOrUse = (row) => {
    const fnEnum = {
      0: {
        msg: '是否启用该轮播图',
        fn: collegeBannerEnable,
      },
      1: {
        msg: '是否禁用该轮播图',
        fn: collegeBannerDisable,
      },
    }
    console.log(fnEnum, row.photoShow)
    ElMessageBox.confirm(fnEnum[row.photoShow].msg, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        fnEnum[row.photoShow].fn(row).then((res) => {
          if (res.code === 200) {
            get()
            ElMessage.success('操作成功')
          }
        })
      })
      .catch()
  }
  // 上移下移
  const movePosition = (scope, type) => {
    // 1上移，2下移
    const _data = {
      otherId: type === 1 ? data.value[scope.$index - 1].id : data.value[scope.$index + 1].id,
      otherVersion: type === 1 ? data.value[scope.$index - 1].version : data.value[scope.$index + 1].version,
      targetId: scope.row.id,
      targetVersion: scope.row.version,
    }
    collegeBannerMove(_data).then((res) => {
      if (res.code === 200) {
        ElMessage.success('移动成功')
        get()
      }
    })
  }

  // 删除
  const deleteRow = (row) => {
    ElMessageBox.confirm('此操作将删除这条数据, 是否继续?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        collegeBannerDelete(row).then((res) => {
          if (res.code === 200) {
            ElMessage.success('删除成功')
            get()
          }
        })
      })
      .catch()
  }
  return {
    data,
    getData: get,
    isLoading: loading,
    stopOrUse,
    movePosition,
    deleteRow,
  }
})

/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-07 15:22:55
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-07 17:00:43
 * @FilePath: \juyao-platform\src\views\businessSchool\management\lessonList\store\detail.ts
 * @Description: 课程详情函数
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import { nextTick, onMounted, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { useLoadingStore } from '@/store/modules/loading'
import { useRoute } from 'vue-router'
import * as api from '@/api/businessSchool'
export const manDetailStore = defineStore('manDetailStore', () => {
  const { handleLoading } = useLoadingStore()
  const route = useRoute()
  const manDetailState = reactive({
    activeName: '0',
    classDetailsInfo: {},
    catalogueList: [],
    flag: false,
    giving: '',
  })

  const getList = () => {
    api.classDetails({ courseId: route.query.id }).then((res: any) => {
      manDetailState.flag = true
      manDetailState.classDetailsInfo = res.data
      manDetailState.catalogueList = res.data.courseDetailVO
      manDetailState.giving = res.data.giving
    })
    // const div = document.querySelector('.mce-container-body')
    // div.attributes('disabled', true)
  }

  // 阿拉伯数字转为汉字
  const convertChinese = (num: string | number) => {
    const arr1 = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
    const arr2 = ['', '十', '百', '千', '万', '十', '百', '千', '亿', '十', '百', '千', '万', '十', '百', '千', '亿'] // 可继续追加更高位转换值
    if (!num) {
      return '零'
    }
    const splitNumberArr = num.toString().split('').reverse()
    let result = ''
    for (const [i, index] of splitNumberArr.entries()) {
      result = arr1[index] + arr2[i] + result
    }
    // 将【零千、零百、零十】换成【零】 【十零】换成【十】
    result = result.replace(/零(千|百|十)/g, '零').replace(/十零/g, '十')
    // 将【零亿】换成【亿】【零万】换成【万】
    result = result.replace(/零亿/g, '亿').replace(/零万/g, '万')
    // 将【亿万】换成【亿】
    result = result.replace(/亿万/g, '亿')
    // 移除末尾的零
    result = result.replace(/零+$/, '')
    // 将【一十】换成【十】（一开头的两位数）
    result = result.replace(/^一十/g, '十')
    return result
  }
  const handleClick = (tab: any) => {
    manDetailState.activeName = tab.index
  }
  const getMsg = () => {
    console.log(123)
  }
  return {
    manDetailState,
    handleClick,
    getMsg,
    convertChinese,
    getList,
  }
})

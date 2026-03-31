/*
 * @Description: 处理页面交互
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 14:31:47
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-06 16:31:26
 */

import { getCurrentInstance, onMounted, reactive, unref } from 'vue'
import { getElHeight } from '@/utils/useDom'

/**
 * 处理页面交互逻辑
 */
export function useUI(menuWrap) {
  const state = reactive({
    // 一二级菜单高度
    leftMaxHeight: 0,
    // 表格高度
    maxHeight: 0,
    // 折叠
    isFolded: false,

    searchEnum: {
      name: '名称',
      brand: '品牌',
      contacts: '联系人',
    },
  })

  onMounted(() => {
    state.leftMaxHeight = getElHeight(
      unref(menuWrap),
      // getCurrentInstance().proxy.$refs.menuWrap as any,
      26
    )
  })

  const setMaxHeight = (h) => {
    state.maxHeight = h - 80
  }

  return {
    state,
    setMaxHeight,
  }
}

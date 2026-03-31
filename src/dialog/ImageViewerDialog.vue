<!--
 * @Description: 文字点击图片预览
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-20 11:01:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-20 13:22:42
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
interface viewList {
  id?: number
  url: string
  flagMany?: boolean
}

const emits = defineEmits(['close'])
const props = defineProps({
  // 图片集合
  imgList: {
    type: Array as PropType<viewList[]>,
    default: () => [],
  },
  // 预览模式 normal:可预览下一张 current：仅可当前图片
  previewMode: {
    type: String,
    default: 'normal',
  },
  // 是否将预览组件append到body上
  teleported: {
    type: Boolean,
    default: false,
  },
})

const handleClose = () => {
  emits('close')
}

const state = reactive({
  // 鼠标是否移入图片中
  isMouseHover: false,

  // 是否开启预览
  previewVisible: false,

  // 鼠标当前移入图片的所属index
  activeHoverIndex: -1,

  // 当前预览图片index
  previewIndex: -1,
})

// 预览队列
const previewList = computed(() => {
  const index = state.previewIndex || 0
  const imgList = props.imgList
  let url: string[] = []

  if (props.previewMode === 'normal') {
    url = imgList
      .slice(index)
      .concat(imgList.slice(0, index))
      .map((v) => v.url)
  }

  if (props.previewMode === 'current') {
    url = [imgList[index]].map((v) => v.url)
  }
  return url
})

// 关闭图片预览
const closePreview = () => {
  state.previewIndex = -1
  state.previewVisible = false
  emits('close')
}
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="图片预览"
      align-center
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="handleClose"
    >
      <el-image-viewer
        :url-list="previewList"
        :teleported="teleported"
        @close="closePreview"
      />
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>

<!--
 * @Description: 图片预览
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 13:17:11
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-14 14:39:01
-->
<script setup lang="ts">
import { computed, reactive } from 'vue'
import { ElImageViewer } from 'element-plus'
import type { PropType } from 'vue'

interface viewList {
  id?: number
  url: string
  flagMany?: boolean
}

const emit = defineEmits(['edit', 'delete', 'default'])

const props = defineProps({
  // 图片集合
  imgList: {
    type: Array as PropType<viewList[]>,
    default: () => [],
  },
  // 图片容器宽度
  width: {
    type: Number,
    default: 160,
  },
  // 图片容器高度
  height: {
    type: Number,
    default: 120,
  },
  // 是否具备预览功能
  hasPreview: {
    type: Boolean,
    default: true,
  },
  // 是否具备编辑功能
  hasEdit: {
    type: Boolean,
    default: false,
  },
  // 是否具备删除功能
  hasDelete: {
    type: Boolean,
    default: false,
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

// 鼠标经过事件 显示预览和删除按钮
const handleHover = (index: number, hoverType: string) => {
  state.activeHoverIndex = index
  state.isMouseHover = hoverType !== 'leave'
}

// 开启图片预览
const onPreview = (index: number) => {
  state.previewIndex = index
  state.previewVisible = true
}

// 关闭图片预览
const closePreview = () => {
  state.previewIndex = -1
  state.previewVisible = false
}
</script>

<template>
  <div class="jy-image-view-wrapper">
    <!-- 图片回显 -->
    <div
      v-for="(item, index) in props.imgList"
      :key="index"
      :style="{
        width: props.width + 'px',
        height: props.height + 'px',
      }"
      class="image-view-item"
      @mouseenter="handleHover(index, '')"
      @mouseleave="handleHover(index, 'leave')"
    >
      <!-- 图片鼠标滑过出现画面 -->
      <div
        v-if="state.isMouseHover && state.activeHoverIndex === index"
        class="view-item-operate"
        :style="{
          width: props.width + 'px',
          height: props.height + 'px',
        }"
      >
        <span v-if="hasPreview && !item.flagMany" class="hover-text" @click="onPreview(index)">预 览</span>
        <span v-if="hasEdit" class="hover-text" @click="emit('edit', item)">修改</span>
        <span v-if="hasDelete" class="hover-text" @click="emit('delete', item)">删 除</span>

        <!-- 下 载 -->
        <slot name="download" :row="item" />

        <!-- 审 核 -->
        <slot name="verify" :row="item" />

        <!-- 驳 回 -->
        <slot name="reject" :row="item" />

        <!-- 自定义 -->
        <slot name="default" :row="item" />

        <!-- 同步 -->
        <slot name="async" :row="item" />

        <!-- hover插槽 -->
        <slot name="hover" :row="item" />
      </div>

      <!-- 图片回显 -->
      <img
        :src="item.url"
        alt=""
        class="img-view-wrap"
        :style="{ width: props.width + 'px', height: props.height + 'px' }"
      />

      <!-- 右上角 -->
      <slot name="rightTop" :row="item" />

      <!-- 右下角 -->
      <slot name="bottomRight" :row="item" />

      <!-- 底部 -->
      <slot name="footer" :row="item" />
    </div>

    <!-- 图片预览 -->
    <div class="jy-image-viewer-box">
      <el-image-viewer
        v-if="state.previewVisible"
        :url-list="previewList"
        :teleported="teleported"
        @close="closePreview"
      />
    </div>
  </div>
</template>

<style>
.jy-image-viewer-box .el-image-viewer__wrapper {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__mask {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  opacity: 0.5;
  background: #000;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__close {
  top: 40px;
  right: 40px;
  width: 44px;
  height: 44px;
  font-size: 24px;
  color: #fff;
  background-color: #606266;
  border-color: #fff;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__btn {
  position: absolute;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  opacity: 0.8;
  cursor: pointer;
  box-sizing: border-box;
  user-select: none;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__btn .el-icon {
  font-size: inherit;
  cursor: pointer;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__prev {
  top: 50%;
  transform: translateY(-50%);
  left: 40px;
  width: 44px;
  height: 44px;
  font-size: 24px;
  color: #fff;
  background-color: #606266;
  border-color: #fff;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__next {
  top: 50%;
  transform: translateY(-50%);
  right: 40px;
  text-indent: 2px;
  width: 44px;
  height: 44px;
  font-size: 24px;
  color: #fff;
  background-color: #606266;
  border-color: #fff;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__actions {
  left: 50%;
  bottom: 30px;
  transform: translateX(-50%);
  width: 282px;
  height: 44px;
  padding: 0 23px;
  background-color: #606266;
  border-color: #fff;
  border-radius: 22px;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__actions__inner {
  width: 100%;
  height: 100%;
  text-align: justify;
  cursor: default;
  font-size: 23px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-around;
}

.jy-image-viewer-box .el-image-viewer__wrapper .el-image-viewer__canvas {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  user-select: none;
}
</style>
<style scoped>
.jy-image-view-wrapper {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  transition: all 0.5s ease-in-out;
}
.jy-image-view-wrapper .image-view-item {
  position: relative;
  border-radius: 2px;
  border: 1px solid #dadee9;
  overflow: hidden;
  background-color: #fff;
  margin: 0 16px 24px 0;
  cursor: pointer;
}

.jy-image-view-wrapper .image-view-item .view-item-operate {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9;
  background: rgba(4, 19, 53, 0.85);
  border-radius: 2px;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.1s ease-in-out;
  animation: fadeIn 0.1s ease-in-out;
}

.jy-image-view-wrapper .image-view-item .view-item-operate span {
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  color: #ffffff;
  line-height: 22px;
}

.jy-image-view-wrapper .image-view-item .view-item-img {
  position: absolute;
  z-index: 7;
  width: 100%;
  height: 100%;
  background-repeat: no-repeat !important;
  background-size: cover !important;
  background-position: 50% !important;
}
</style>

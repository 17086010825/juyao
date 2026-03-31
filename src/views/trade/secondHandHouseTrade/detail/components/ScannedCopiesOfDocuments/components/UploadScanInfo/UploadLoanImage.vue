<!--
 * @Author: bowen
 * @Date: 2023-02-06 16:24:37
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-21 18:37:33
 * @Description: 上传图片组件
-->
<script setup lang="ts">
import { ElImageViewer } from 'element-plus'
import useImageUpload from '@/components/ReUpload/hook/useImageUpload'
import type { PropType } from 'vue'

import { useScanInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useScanInfoStore'
import { deepClone } from '@/utils/common'

const scanInfoStore = useScanInfoStore()

const { handleChange } = useImageUpload()
const emit = defineEmits(['upload', 'closePreview'])
const props = defineProps({
  // 上传文件接口类型
  fileType: {
    type: String,
    required: true,
  },
  // 图片列表
  imgList: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  // 默认接收图片类型
  accept: {
    type: String,
    default:
      'image/gif, image/jpeg, image/jpg, image/png, image/GIF, image/JPEG, image/JPG, image/PNG',
  },
  // 上传文案
  uploadText: {
    type: String,
    default: '上传图片',
  },
  // 是否展示删除按钮
  deleteBtn: {
    type: Boolean,
    default: true,
  },
  // 图片容器宽度
  width: {
    type: Number,
    default: 214,
  },
  // 图片容器宽度
  height: {
    type: Number,
    default: 120,
  },
  // 上传图片最小宽度
  limitWidth: {
    type: Number,
    default: null,
  },
  // 上传图片最小高度
  limitHeight: {
    type: Number,
    default: null,
  },
  // 最大上传图片数
  max: {
    type: Number,
    default: 1000,
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  // 建议尺寸
  suggestSizeLabel: {
    type: String,
    default: '',
  },
  // 图片大小单位
  maxSizeUnit: {
    type: String as PropType<'kb' | 'M'>,
    default: 'M',
  },
  // 图片大小限制
  maxSize: {
    type: Number,
    default: 999,
  },
  // 是否将预览组件append到body上
  teleported: {
    type: Boolean,
    default: false,
  },
})

const uploadInput = ref(null)

const fileType = ref(null)
const fileSubType = ref(null)

const state = reactive({
  // 当前鼠标移入图片index
  activeHoverIndex: -1,

  // 鼠标是否移入图片
  listHover: false,

  // 开启预览
  previewDialogVisible: false,

  // 当前预览图片index
  previewIndex: -1,
})

// 预览队列
const previewList = computed(() => {
  const index = state.previewIndex || 0
  const imgList = props.imgList
  const urls = imgList
    .slice(index)
    .concat(imgList.slice(0, index))
    .map((v) => v)
  return urls
})

// 设置鼠标移入移除样式
const handleListHover = (index: number, type: string) => {
  state.activeHoverIndex = index
  state.listHover = type !== 'leave'
}

// 删除图片
const onRemove = (index: number) => {
  const imgList = props.imgList
  const currentList = imgList
    .slice(0, index)
    .concat(imgList.slice(index + 1, imgList.length))
  emit('upload', currentList)
}

// 开启图片预览
const onPreview = (index: number) => {
  state.previewIndex = index
  state.previewDialogVisible = true
}

// 关闭图片预览
const closePreview = () => {
  state.previewIndex = -1
  state.previewDialogVisible = false
}

const handleUpload = async ($event, props, emit, uploadInput) => {
  const arr =
    (await handleChange(
      $event,
      { ...props, imgList: props.imgList.map((i) => i.url) },
      emit,
      uploadInput,
      false,
    )) || []
  const list = arr.map((i) => ({
    url: i,
    fileType: null,
    fileTypeName: '',
    fileSubType: null,
    fileSubTypeName: '',
  }))
  emit('upload', list)
}

const handleFileTypeChange = (e, index) => {
  const list = deepClone(props.imgList)
  list[index].fileType = e
  emit('upload', list)
}
const handleSubFileTypeChange = (e, index) => {
  const list = deepClone(props.imgList)
  list[index].fileSubType = e
  emit('upload', list)
}
</script>

<template>
  <div
    class="jy-image-upload-wrapper"
    :class="disabled ? 'disabled-style' : ''"
  >
    <!-- 图片回显 -->
    <div
      v-for="(item, index) in imgList"
      :key="index"
      style="margin-bottom: 24px; margin-right: 12px"
    >
      <div
        class="upload-wrap"
        :style="{
          width: props.width + 'px',
          height: props.height + 'px',
          marginBottom: 6 + 'px',
        }"
        @mouseenter="handleListHover(index, '')"
        @mouseleave="handleListHover(index, 'leave')"
      >
        <!-- 图片鼠标滑过出现画面 -->
        <div
          v-if="state.listHover && index === state.activeHoverIndex"
          class="list-review"
          :style="{
            width: props.width + 'px',
            height: props.height + 'px',
          }"
        >
          <span @click="onPreview(index)">预 览</span>
          <span v-if="props.deleteBtn" @click="onRemove(index)">删 除</span>
        </div>
        <div :style="'background:url(' + item.url + ')'" class="img-view" />
      </div>
      <div class="jy-flex-col">
        <el-select
          v-model="fileType"
          placeholder="请选择所属类型"
          @change="(e) => handleFileTypeChange(e, index)"
        >
          <el-option
            v-for="type in scanInfoStore.types"
            :key="type.code"
            :value="type.code"
            :label="type.label"
          />
        </el-select>
        <el-select
          v-model="fileSubType"
          placeholder="请选择文件类型"
          style="margin-top: 6px"
          @change="(e) => handleSubFileTypeChange(e, index)"
        >
          <el-option
            v-for="type in scanInfoStore.enumMap['second_spare_part_buy']"
            :key="type.code"
            :value="type.code"
            :label="type.label"
          />
        </el-select>
      </div>
    </div>

    <!-- 上传样式 -->
    <div
      v-if="imgList?.length < props.max"
      class="upload-wrap"
      :style="{
        width: props.width + 'px',
        height: props.height + 'px',
      }"
    >
      <input
        ref="uploadInput"
        class="upload-input"
        title="上传图片"
        type="file"
        :multiple="props.max > 1"
        :accept="props.accept"
        @change="handleUpload($event, props, emit, uploadInput)"
      />
      <div class="upload-content">
        <svg
          class="upload-icon"
          viewBox="0 0 1024 1024"
          xmlns="http://www.w3.org/2000/svg"
          data-v-029747aa=""
        >
          <path
            fill="currentColor"
            d="M480 480V128a32 32 0 0 1 64 0v352h352a32 32 0 1 1 0 64H544v352a32 32 0 1 1-64 0V544H128a32 32 0 0 1 0-64h352z"
          />
        </svg>
        <div class="title">{{ props.uploadText }}</div>
      </div>
    </div>
    <div class="img-limit-wrap">
      <div class="notes-content">
        <span v-if="props.limitWidth && props.limitHeight"
          >注：图片尺寸规定为{{ props.limitWidth }}px*{{
            props.limitHeight
          }}px</span
        >
        <span v-if="props.maxSize && props.maxSize !== 999"
          >图片尺寸不能大于{{ props.maxSize }} {{ props.maxSizeUnit }}</span
        >
        <span v-if="props.suggestSizeLabel">{{ props.suggestSizeLabel }}</span>
      </div>
    </div>

    <!-- 图片预览 -->
    <div class="jy-image-viewer-box">
      <el-image-viewer
        v-if="state.previewDialogVisible"
        :url-list="previewList"
        :teleported="teleported"
        @close="closePreview"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.disabled-style {
  cursor: not-allowed;
  pointer-events: none;
}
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

.jy-image-viewer-box
  .el-image-viewer__wrapper
  .el-image-viewer__actions__inner {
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
.jy-image-upload-wrapper {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  transition: all 0.5s ease-in-out;
}

.jy-image-upload-wrapper .upload-wrap {
  position: relative;
  border-radius: 2px;
  border: 1px solid #dadee9;
  overflow: hidden;
  background-color: #fff;
  /* margin: 0 16px 6px 0; */
  cursor: pointer;
}

.jy-image-upload-wrapper .upload-wrap .list-review {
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

.jy-image-upload-wrapper .upload-wrap .list-review span {
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  color: #ffffff;
  line-height: 22px;
}

.jy-image-upload-wrapper .upload-wrap .img-view {
  position: absolute;
  z-index: 7;
  width: 100%;
  height: 100%;
  background-repeat: no-repeat !important;
  background-size: cover !important;
  background-position: 50% !important;
}

.jy-image-upload-wrapper .upload-wrap .upload-input {
  position: absolute;
  z-index: 7;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.jy-image-upload-wrapper .upload-wrap .upload-content {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.jy-image-upload-wrapper .upload-wrap .upload-content .upload-icon {
  width: 28px;
  height: 28px;
  margin-bottom: 8px;
}

.jy-image-upload-wrapper .img-limit-wrap {
  width: 100%;
  height: 30px;
}

.jy-image-upload-wrapper .img-limit-wrap .notes-content {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 12, 12, 1);
}
</style>

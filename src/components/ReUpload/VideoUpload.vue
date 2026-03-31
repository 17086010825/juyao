<!--
 * @Description: 视频上传
 * @Date: 2023-02-10 16:27:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-07 13:59:18
 * @FilePath: \juyao-business\src\components\ReUpload\VideoUpload.vue
-->
<script lang="ts" setup>
import { uploadShortVideo } from '@/api/common'
import { ElMessage } from 'element-plus'
const emit = defineEmits(['getVideoUrl'])
const props = defineProps({
  // 图片容器宽度
  width: {
    type: Number,
    default: 160,
  },
  // 图片容器宽度
  height: {
    type: Number,
    default: 120,
  },
  // 上传文案
  uploadText: {
    type: String,
    default: '上传视频',
  },
  videoUrl: {
    type: String,
    default: '',
  },
  maxSize: {
    type: Number,
    default: 0,
  },
})
const url = ref(null)
watch(
  () => props.videoUrl,
  (nVal) => {
    console.log('🚀 ~ file: VideoUpload.vue:36 ~ nVal', nVal)
    url.value = props.videoUrl
  }
)

const handleChange = (file) => {
  console.log('🚀 ~ file: VideoUpload.vue:27 ~ handleChange ~ files', file.target.files)
  const formData = new FormData()
  const fileSize = file.target.files[0].size
  const suffix = file.target.files[0].name.split('.')[1]
  const videolist = ['mp4', 'm2v', 'mkv', 'rmvb', 'wmv', 'avi', 'flv', 'mov', 'm4v']
  const result = videolist.find((item) => item === suffix)
  if (result) {
    // 限制视频格式
    if (props.maxSize > 0) {
      // 限制视频大小

      if (fileSize / (1024 * 1024) < props.maxSize) {
        formData.append('file', file.target.files[0])
      } else {
        ElMessage.error(`请上传小于${props.maxSize}M视频`)
        return
      }
    }
  } else {
    ElMessage.error('请上传正确视频格式')
    return
  }

  videoApi(formData)
}
// 上传视频接口
const videoApi = (formData) => {
  uploadShortVideo(formData).then((res) => {
    url.value = `${res.data.urlPrefix}/${res.data.urlPath}`
    console.log('url:::::::::::', url.value)
    emit('getVideoUrl', url.value)
  })
}
</script>
<template>
  <div class="video-upload">
    <!-- 视频回显 -->
    <div v-if="url">
      <label for="">
        <el-button type="primary">更换视频</el-button>
        <input ref="uploadInput" accept="video/*" class="change-video" title="上传图片" type="file" @change="handleChange" />
      </label>

      <video :src="url" :custom-cache="true" style="width: 100%; height: 200px" controls />
    </div>
    <!-- 上传样式 -->
    <div v-else class="upload-wrap" :style="{
      width: props.width + 'px',
      height: props.height + 'px',
    }">
      <input ref="uploadInput" accept="video/*" class="upload-input" title="上传图片" type="file" @change="handleChange" />
      <div class="upload-content">
        <svg class="upload-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" data-v-029747aa="">
          <path fill="currentColor"
            d="M480 480V128a32 32 0 0 1 64 0v352h352a32 32 0 1 1 0 64H544v352a32 32 0 1 1-64 0V544H128a32 32 0 0 1 0-64h352z" />
        </svg>
        <div class="title">{{ props.uploadText }}</div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.video-upload {
  width: 100%;
}

.upload-wrap {
  position: relative;
  border-radius: 2px;
  border: 1px solid #dadee9;
  overflow: hidden;
  background-color: #fff;
  margin: 0 16px 24px 0;
  cursor: pointer;
}

.upload-wrap .list-review {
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

.upload-wrap .list-review span {
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  color: #ffffff;
  line-height: 22px;
}

.upload-wrap .upload-content {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.upload-content .upload-icon {
  width: 28px;
  height: 28px;
  margin-bottom: 8px;
}

.upload-input {
  position: absolute;
  z-index: 7;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.change-video {
  position: absolute;
  top: 0;
  opacity: 0;
  left: 10px;
  cursor: pointer;
}
</style>

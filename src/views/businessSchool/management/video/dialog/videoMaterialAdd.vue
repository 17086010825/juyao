<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-05 14:20:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-27 14:34:18
 * @FilePath: \juyao-business\src\views\businessSchool\management\video\dialog\videoMaterialAdd.vue
 * @Description: 新增视频
-->
<script lang="ts" setup>
import Vue, { computed, reactive, ref } from 'vue'
import { viAddStore } from '../store/addDialog'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { videoStore } from '../store/index'
import VideoUploadSection from '@/components/ReUpload/VideoUploadSection.vue'
import * as api from '@/api/businessSchool'
const { viAddState, onCancel, getUrl, getEditRow, onSubmit } = viAddStore()
const { videoState } = videoStore()
const formRef = ref<FormInstance>()
const rules = reactive({
  videoName: [{ required: true, message: '请输入课程标题', trigger: 'blur' }],
})
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  type: {
    type: Number,
    default: 1,
  },
  id: {
    type: Number,
    default: 1,
  },
  parameterData: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['refresh'])

if (videoState.type === 2 || videoState.type === 3 || videoState.type === 4) {
  getEditRow()
} else {
  viAddState.fileInfo.originalName = ''
  viAddState.fileInfo.videoUrl = ''
  viAddState.form.videoName = ''
  viAddState.form.videoUrl = ''
}
</script>
<template>
  <el-dialog
    v-model="viAddState.visible"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :title="videoState.childTitle"
    width="600px"
    :before-close="onCancel"
  >
    <div class="video-material-add">
      <el-form
        ref="formRef"
        :model="viAddState.form"
        label-width="100px"
        :rules="rules"
      >
        <el-form-item label="课程标题" prop="videoName">
          <el-input
            v-model="viAddState.form.videoName"
            :disabled="videoState.type === 3 || videoState.type === 4"
            placeholder="单行输入"
          />
          <div
            class="upload-btn"
            v-if="videoState.type !== 2 && videoState.type !== 3"
          >
            <VideoUploadSection @getUrl="getUrl" />
            <div class="tip-message">
              <p>仅支持HEVC(H.265)编码器生成的MP4格式文件</p>
              <p>建议单个视频文件上传大小不超过1GB</p>
              <p>上传完请不要关闭本页面，否则未完成的视频会自动取消</p>
            </div>
            <div v-if="videoState.type !== 2" class="up-video">
              <p>{{ viAddState.fileInfo.originalName }}</p>
              <div v-if="viAddState.fileInfo.videoUrl">
                <span>100%</span>
                <span class="success">上传成功</span>
              </div>
            </div>
          </div>
          <video
            v-if="videoState.type === 3"
            controls
            autoplay
            width="400"
            height="340"
            style="margin-top: 20px"
            :src="viAddState.form.videoUrl"
          />
        </el-form-item>
      </el-form>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button
          type="primary"
          :loading="viAddState.subLoading"
          @click="onSubmit(formRef)"
          >确认</el-button
        >
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.video-material-add {
  .hz-mr16 {
    margin-top: 15px;
    width: 110px;
  }

  .up-video {
    display: flex;
    justify-content: space-between;

    p {
      margin: 0;
      height: 22px;
      width: 250px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .success {
      margin-left: 30px;
    }
  }
  .upload-btn {
    margin-top: 15px;
  }
  .tip-message {
    height: 67px;
    margin-top: 10px;

    p {
      margin: 0;
      height: 18px;
    }

    font-size: 10px;
    background-color: rgb(250, 231, 231);
    color: rgb(193, 67, 67);
  }
}
</style>

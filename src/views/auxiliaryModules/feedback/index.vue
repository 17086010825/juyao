<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 19:21:47
 * @Description: 意见反馈
-->
<script setup lang="ts">
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import * as api from '@/api/auxiliaryModules/feedback'
import { ElMessage } from 'element-plus'

const result = ref(false)
const form = reactive({
  content: '',
  urls: [],
})

const submit = async () => {
  if (!form.content) {
    ElMessage.warning('请填写建议内容!')
    return
  }
  await api.saveFeedback(form)
  ElMessage.success('保存成功!')
  result.value = true
}
onMounted(() => {
  result.value = false
})
</script>

<template>
  <div v-if="!result" class="feedback">
    <div class="title">您的建议是?</div>
    <div style="margin-top: 24px">
      您好!为了给您提供更好的产品和服务,我们希望收集您使用合众房产信息交易平台时的看法或建议。对您的配合和支持表示衷心感谢！
    </div>
    <el-input
      v-model="form.content"
      type="textarea"
      max-length="200"
      show-word-limit
      :rows="6"
      placeholder="欢迎您反馈对合众房产信息交易平台的使用建议,帮助我们做的更好(必填)"
      style="margin-top: 12px"
    ></el-input>
    <div style="margin-top: 24px; color: var(--el-color-info)">
      反馈页面截图,最多五张(选填),支持类型JPG,JPEG,PNG,GIF
    </div>
    <ImageUploadVue
      :img-list="form.urls"
      file-type="assist"
      :max="5"
      :width="100"
      :height="100"
      style="margin-top: 12px"
      @upload="(e) => (form.urls = e)"
    />
    <div class="jy-align-center;">
      <el-button type="primary" @click="submit">提交</el-button>
      <!-- <el-button>取消</el-button> -->
    </div>
  </div>
  <div v-else>
    <el-result icon="success" title="反馈成功!" sub-title="感谢您的建议!">
      <template #extra>
        <el-button type="primary" @click="$router.push('/')"
          >返回首页</el-button
        >
      </template>
    </el-result>
  </div>
</template>

<style scoped lang="scss">
.feedback {
  width: 1000px;
  margin: 24px auto !important;
  background-color: #fff;
  padding: 36px 96px 48px 48px;
  .title {
    font-size: 26px;
    font-weight: 600;
  }
}
</style>

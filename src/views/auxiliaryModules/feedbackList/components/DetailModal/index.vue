<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 19:22:03
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import * as api from '@/api/auxiliaryModules/feedback'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  row: {
    type: Object as PropType<any>,
    required: false,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)
const adoptedLoading = ref(false)
const form = reactive({
  content: '',
  urls: [],
})
const data = ref<any>({})

const handleAdopted = async () => {
  adoptedLoading.value = true
  await api.adopted({ id: props.row.data.id })
  ElMessage.success({
    message: '采纳成功！',
  })

  search()
  adoptedLoading.value = false
}

const submit = async () => {
  submitLoading.value = true
  await api.confirmationOfResponse({ id: props.row.data.id, ...form })
  ElMessage.success({
    message: '回复成功！',
  })
  submitLoading.value = false
  emits('close')
  emits('refresh')
}

const search = async () => {
  api.previewFeedback({ id: props.row.data.id }).then((res: { data: any }) => {
    data.value = res.data
  })
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      search()
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="row.title"
    fullscreen
    destroy-on-close
    @close="emits('close')"
  >
    <el-form label-width="120px" label-suffix=":">
      <el-form-item label="反馈内容">
        <div>
          <div>
            {{ data.content }}
          </div>
          <el-image
            v-for="(item, index) in data.urls"
            :key="item"
            :src="item"
            class="img"
            :preview-src-list="data.urls"
            :initial-index="index"
          ></el-image>
        </div>
      </el-form-item>
      <el-form-item label="反馈人">{{ data.userName }}</el-form-item>
      <el-form-item label="登录手机">{{ data.userPhone }}</el-form-item>
      <el-form-item label="反馈时间">{{ data.createTime }}</el-form-item>

      <el-form-item label="">
        <div v-if="data.flagAccept" style="color: var(--jy-color-blue)">
          已采纳
        </div>
        <el-button v-else plain type="primary" @click="handleAdopted"
          >采纳</el-button
        >
      </el-form-item>

      <div class="feedbackBlock">
        <el-form-item label="回复内容">
          <div>
            <div v-if="data.flagReply">
              {{ data.replyContent }}
            </div>
            <el-input
              v-else
              v-model="form.content"
              type="textarea"
              placeholder="请输入回复内容"
              maxlength="2000"
              style="width: 600px"
              show-word-limit
              :rows="4"
            ></el-input>
            <div class="jy-flex-row" style="margin-top: 12px">
              <el-image
                v-for="(item, index) in data.replyUrls"
                :key="item"
                :src="item"
                class="img"
                :preview-src-list="data.replyUrls"
                :initial-index="index"
              ></el-image>
              <ImageUploadVue
                v-if="data.flagReply === 0"
                :img-list="form.urls"
                file-type="assist"
                :width="100"
                :height="100"
                @upload="(e) => (form.urls = e)"
              />
            </div>
          </div>
        </el-form-item>
        <template v-if="data.flagReply">
          <el-form-item label="回复人">{{ data.replyUserName }}</el-form-item>
          <el-form-item label="回复时间">{{ data.replyDate }}</el-form-item>
        </template>
        <el-form-item v-if="data.flagReply === 0" label="">
          <div class="jy-align-center">
            <el-button type="primary" @click="submit">确认回复</el-button>
            <el-button @click="emits('close')">取消</el-button>
          </div>
        </el-form-item>
      </div>
    </el-form>
  </el-dialog>
</template>

<style scoped>
.img {
  width: 100px;
  height: 100px;
  margin-right: 12px;
}
.feedbackBlock {
  background: #eee;
  padding: 12px 0;
}
</style>

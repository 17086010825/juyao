<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 15:23:34
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import TinymceVue from '@/components/Tinymce/index.vue'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import * as api from '@/api/auxiliaryModules/pressReleases'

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
const modalFormRef = ref(null)
const form = reactive({
  urlType: 1,
  url: '',
  title: '',
  content: '',
})

const submit = async () => {
  submitLoading.value = true
  try {
    modalFormRef.value.validate(async (valid, fields) => {
      if (valid) {
        console.log(form)
        if (props.row.type === 'edit') {
          await api.editPressReleases({ id: props.row.data.id, ...form })
          ElMessage.success({
            message: '编辑成功！',
          })
        } else {
          await api.createPressReleases(form)
          ElMessage.success({
            message: '新增成功！',
          })
        }

        emits('close')
        emits('refresh')
      }
    })
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      if (props.row.type === 'edit') {
        Object.assign(form, props.row.data)
      }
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
    <el-form ref="modalFormRef" :model="form">
      <el-form-item
        label="标题"
        prop="title"
        :rules="[
          {
            required: true,
            message: '请输入标题',
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="form.title"
          placeholder="请输入标题,不超过100个字符"
        />
      </el-form-item>
      <el-form-item label="上传">
        <div>
          <el-radio-group v-model="form.urlType" @change="form.url = ''">
            <el-radio :label="1">图片</el-radio>
            <el-radio :label="2">视频</el-radio>
          </el-radio-group>
          <ImageUploadVue
            v-if="form.urlType === 1"
            file-type="assist"
            :imgList="form.url ? [form.url] : []"
            @upload="
              (e) => {
                form.url = e[0]
              }
            "
          />
          <VideoUploadVue v-else-if="form.urlType === 2" :videoUrl="form.url" />
        </div>
      </el-form-item>
      <el-form-item label="内容">
        <TinymceVue v-model="form.content" :height="500" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style scoped></style>

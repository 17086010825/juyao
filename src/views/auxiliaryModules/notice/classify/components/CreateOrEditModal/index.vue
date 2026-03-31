<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 09:52:58
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import * as api from '@/api/auxiliaryModules/notice'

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
const modalFormRef = ref()
const form = reactive({
  typeName: '',
  imageUrl: null,
  status: 1,
})

const submit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.row.type === 'edit') {
          await api.editClassifyNotice({ id: props.row.data.id, ...form })
          ElMessage.success({
            message: '编辑成功！',
          })
        } else {
          await api.createClassifyNotice(form)
          ElMessage.success({
            message: '新增成功！',
          })
        }
        emits('close')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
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
    destroy-on-close
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form
      ref="modalFormRef"
      :model="form"
      label-width="120px"
      label-suffix=":"
    >
      <el-form-item
        label="分类名称"
        prop="typeName"
        :rules="[
          {
            required: true,
            message: '请输入分类名称',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.typeName" placeholder="请输入分类名称" />
      </el-form-item>
      <el-form-item
        label="背景图片"
        prop="imageUrl"
        :rules="[
          {
            required: true,
            message: '请上传图片',
            trigger: 'change',
          },
        ]"
      >
        <!-- TODO: 需要图片裁剪 -->
        <div>
          <ImageUploadVue
            file-type="assist"
            :imgList="form.imageUrl ? [form.imageUrl] : []"
            :max="1"
            suggestSizeLabel="此处背景图用于公告展示时的背景"
            @upload="(e) => (form.imageUrl = e[0])"
          />
        </div>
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

<!--
 * @Author: bowen
 * @Date: 2022-09-20 09:33:28
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-20 13:58:33
 * @Description: 驳回弹窗
-->
<script setup lang="ts">
const props = defineProps({
  visible: { type: Boolean, required: true, default: false },
  title: { type: String, default: '驳回原因' },
  loading: {
    type: Boolean,
    default() {
      return false
    },
  },
  hasUpload: {
    type: Boolean,
    default() {
      return false
    },
  },
  // text 字段是否必填
  textRequired: {
    type: Boolean,
    default: false,
  },
})
const emits = defineEmits(['submit', 'AfterModalSubmit', 'handleModalClose'])

const modalFormRef = ref(null)

const modal = reactive({
  visible: false,
  loading: false,
  submitLoading: false,
  cancel: () => {
    emits('handleModalClose')
  },
})
const modalForm = reactive({
  text: '',
  imgList: [],
})
watch(
  () => props.visible,
  (val) => {
    if (!val) {
      modalForm.text = ''
    }
  }
)
watch(
  () => props.loading,
  (val) => {
    modal.submitLoading = val
  }
)
const submit = () => {
  if (props.hasUpload) {
    emits('submit', modalForm)
  } else {
    // 驳回原因必填时
    if (props.textRequired) {
      modalFormRef.validate((valid) => {
        if (valid) emits('submit', modalForm.text)
      })
    } else {
      emits('submit', modalForm.text)
    }
  }
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" width="400px" @close="emits('handleModalClose')">
    <el-form ref="modalFormRef" :model="modalForm">
      <el-form-item
        label-width="0"
        prop="text"
        :rules="[
          {
            required: textRequired,
            message: '请输入驳回原因',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="modalForm.text" placeholder="请输入驳回原因" type="textarea" :rows="6" resize="none" />
      </el-form-item>
      <el-form-item v-if="hasUpload" prop="imgList" class="img-file">
        <!-- <FileUploadNew
          :form="modalForm"
          :photo-name="'imgList'"
          :need-next-img="true"
          folder-name="report"
        /> -->
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="modal.cancel">取 消</el-button>
        <el-button type="primary" :loading="modal.submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.el-form-item {
  margin-right: 0;
  margin-bottom: 0;
}
:v-deep(.img-file) {
  .file-upload {
    display: flex;
    flex-wrap: wrap;
    .upload-wrap {
      margin: 8px 8px 8px 0px !important;
    }
  }
}
</style>

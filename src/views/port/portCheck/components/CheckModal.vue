<!--
 * @Author: bowen
 * @Date: 2022-09-16 10:56:28
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-09 08:26:23
 * @Description: 新增端口申请
-->
<script setup lang="ts">
import { applyStatus } from '@/api/port'
import { ElMessage } from 'element-plus'
const props = defineProps({
  visible: { type: Boolean, required: true, default: false },
  dataId: {
    type: Number,
    default() {
      return null
    },
  },
  version: Number,
})
const emits = defineEmits(['AfterModalSubmit', 'handleModalClose'])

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
  examineReasons: '',
})

const submit = () => {
  modalFormRef.value.validate((state) => {
    if (state) {
      modal.submitLoading = true
      const params = {
        id: props.dataId,
        version: props.version,
        examineReasons: modalForm.examineReasons,
      }
      const func = applyStatus
      func(params)
        .then((res: any) => {
          modal.submitLoading = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '操作成功',
            })
            modal.visible = false
            modalForm.examineReasons = ''
            emits('handleModalClose')
            emits('AfterModalSubmit')
          }
        })
        .catch(() => {
          modal.submitLoading = false
        })
    }
  })
}
</script>

<template>
  <el-dialog :model-value="visible" title="端口审核" width="400px" @close="emits('handleModalClose')">
    <el-form ref="modalFormRef" :model="modalForm" label-width="80px">
      <el-form-item label="备注信息" prop="examineReasons">
        <el-input v-model="modalForm.examineReasons" type="textarea" rows="4" placeholder clearable />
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

<style lang="scss" scoped></style>

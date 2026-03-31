<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-03 09:35:17
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { saveElectronicContracts } from '@/api/house/newHouse/detail'

import UploadPdf from '@/components/ReUpload/UploadPdf.vue'
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  houseId: {
    type: String,
    default() {
      return ''
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const uploadRef = ref(null)
// TODO: 合同上传未做
const defaultParams = () => ({
  dealName: '',
  startTime: '',
  endTime: '',
  version: 0,
  houseId: null,
  dealUrl: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  dealName: [{ required: true, message: '请输入合同名称', trigger: 'blur' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'check' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'check' }],
})

const handleUpload = (arr) => {
  form.dealUrl = arr[0]
}

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      saveElectronicContracts(form).then((res) => {
        if (res.code === 200) {
          ElMessage.success({
            message: '提交成功！',
          })
          emits('after-modal-submit')
        } else {
          ElMessage.warning({
            message: res.message,
          })
        }
      })
    }
  })
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      form.houseId = props.houseId
    } else {
      Object.assign(form, defaultParams())
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item prop="dealName" label="合同名称">
        <el-input v-model="form.dealName" placeholder="请输入电子合同" />
      </el-form-item>
      <el-form-item prop="startTime" label="合同开始时间">
        <el-date-picker v-model="form.startTime" type="date" placeholder="开始日期" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item prop="endTime" label="合同结束时间">
        <el-date-picker v-model="form.endTime" type="date" placeholder="结束日期" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="PDF合同">
        <UploadPdf ref="uploadRef" @upload="handleUpload" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>

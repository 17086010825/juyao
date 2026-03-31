<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-15 13:59:44
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-15 14:16:23
 * @FilePath: \juyao-platform\src\views\port\recon\dialog\Adopt.vue
 * @Description: 端口通过
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { detailStatus } from '@/api/port'
const props = defineProps({
  rejectId: {
    type: [Number, String],
    default: '',
  },
})
const emit = defineEmits(['onCancel', 'getList'])
const state = reactive({
  visible: true,
  form: {
    id: '',
    name: '',
    time: '',
  },
})
const rejectRef = ref()

const onCancel = () => {
  emit('onCancel')
}
const submitReject = (rejectRef) => {
  rejectRef.validate((valid) => {
    if (valid) {
      console.log(123)
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" :before-close="onCancel" title="通过" width="500px">
    <el-form ref="rejectRef" :model="state.form" label-width="100px">
      <el-form-item
        label="58经纪人ID"
        prop="reason"
        :rules="{
          required: true,
          message: '请输入',
          trigger: 'blur',
        }"
      >
        <el-input v-model="state.form.id" placeholder="请输入经纪人ID" />
      </el-form-item>
      <el-form-item
        label="商品名称"
        prop="reason"
        :rules="{
          required: true,
          message: '请选择',
          trigger: 'blur',
        }"
      >
        <el-input v-model="state.form.name" placeholder="请选择商品名称" />
      </el-form-item>
      <el-form-item
        label="服务时间"
        prop="reason"
        :rules="{
          required: true,
          message: '请选择',
          trigger: 'blur',
        }"
      >
        <el-date-picker v-model="state.form.time" type="date" placeholder="选择服务时间" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel()">取 消</el-button>
      <el-button type="primary" @click="submitReject(rejectRef)">确 定</el-button>
    </template>
  </el-dialog>
</template>

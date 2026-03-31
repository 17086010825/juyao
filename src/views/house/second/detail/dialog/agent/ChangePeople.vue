<!--
 * @Description: 变更房屋图片人，户型图人，拍摄人
 * @Date: 2023-01-13 16:33:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-03 10:27:05
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\agent\ChangePeople.vue
-->
<script lang="ts" setup>
import { getPerson } from '@/api/house/second/detail'
const props = defineProps({
  title: String,
  id: String, //房屋id
})
const emit = defineEmits(['onCancel', 'onSubmit', 'refresh'])
const form = ref()
const state = reactive({
  visible: true,
  loading: false,
  form: {
    user: '',
    content: '',
  },
  title: `变更${props.title}`,
})

// 获取变更人信息
const getList = () => {
  getPerson().then((res) => {
    state.form.user = `${res.data.userName}-${res.data.deptName}`
  })
}
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      emit('onSubmit', state.form)
      emit('onCancel')
      emit('refresh')
    }
  })
}

getList()
</script>
<template>
  <el-dialog v-model="state.visible" :title="state.title" width="400px" :before-close="onCancel">
    <div>
      <el-form ref="form" :model="state.form" label-width="100px">
        <el-form-item :label="'申请人'">
          <el-input v-model="state.form.user" disabled />
        </el-form-item>
        <el-form-item
          :label="'变更原因'"
          prop="content"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-input
            v-model="state.form.content"
            type="textarea"
            maxlength="500"
            show-word-limit
            placeholder="请输入原因"
          />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.loading" @click="onSubmit(form)">确定</el-button>
    </template>
  </el-dialog>
</template>

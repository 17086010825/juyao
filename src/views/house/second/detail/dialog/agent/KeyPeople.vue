<!--
 * @Description:新增、变更拿钥匙人
 * @Date: 2023-01-14 10:56:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-03 09:12:17
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\agent\KeyPeople.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { addKeyPerson, alterationKeyPerson } from '@/api/house/second/detail'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
const props = defineProps({
  type: String,
  id: String, //房源id
})

const emit = defineEmits(['onCancel', 'refresh', 'onSubmit'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  form: {
    userIds: [],
    time: '',
    urls: [],
    userId: '',
  },
  title: props.type === 'add' ? '新增钥匙人' : '变更钥匙人',
})
const rules = reactive({
  time: [{ required: true, message: '请选择时间', trigger: 'blur' }],
  userIds: [{ required: true, message: '请选择申请人', trigger: 'change' }],
  reason: [{ required: true, message: '请输入翻盘原因', trigger: 'blur' }],
})

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      console.log(state.form)
      state.form.userId = state.form.userIds[state.form.userIds.length - 1]
      const request = props.type === 'add' ? addKeyPerson : alterationKeyPerson
      request(props.id, state.form).then((res) => {
        ElMessage.success(`${state.title}成功`)
        emit('onCancel')
        emit('refresh')
      })
    }
  })
}
const handleUpload = (e) => {
  state.form.urls = e
}
</script>
<template>
  <el-dialog v-model="state.visible" :title="state.title" width="600px" :before-close="onCancel">
    <el-form ref="ruleFormRef" :model="state.form" :rules="rules" label-width="120px">
      <el-form-item label="拿钥匙时间" prop="time">
        <el-date-picker v-model="state.form.time" type="date" placeholder="请选择时间" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="拿钥匙人" prop="userId">
        <PeopleSearch ref="peopleSearchRef" v-model="state.form.userIds" input-width="215px" />
      </el-form-item>
      <el-form-item label="钥匙收据" prop="img">
        <ImageUpload file-type="second_house" :img-list="state.form.urls" :max="5" @upload="handleUpload" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(ruleFormRef)"> 提交 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

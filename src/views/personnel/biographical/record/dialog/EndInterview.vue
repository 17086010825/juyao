<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'
import { finishInterview } from '@/api/personnel'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  id: String, //唯一标示
  version: Number, //版本号
})
const emit = defineEmits(['onCancel','refresh'])
const state = reactive({
  visible: true,
  form: {
    flagJoin: null,
    remark: '',
    flagPass: null,
    grade: 0,
  },
})
const form = ref()
const onCancel = () => {
  emit('onCancel')
}

const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      console.log(state.form)
      finishInterview(props.id, props.version, state.form).then(() => {
        ElMessage.success('面试结束')
        emit('onCancel')
        emit('refresh')
      })
    }
  })
}
initEnum()
</script>

<template>
  <el-dialog
    v-model="state.visible"
    title="面试结果"
    width="600px"
    :before-close="onCancel"
  >
    <el-form ref="form" :model="state.form" label-width="150">
      <el-form-item
        prop="flagJoin"
        label="是否参加面试"
        :rules="[{ required: true, message: '请选择', trigger: 'blur' }]"
      >
        <el-radio-group v-model="state.form.flagJoin">
          <el-radio :label="1">已参加面试</el-radio>
          <el-radio :label="2">未参加面试</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        prop="flagPass"
        v-if="state.form.flagJoin === 1"
        label="面试结果"
        :rules="[{ required: true, message: '请选择', trigger: 'blur' }]"
      >
        <el-radio-group v-model="state.form.flagPass">
          <el-radio :label="3">通过</el-radio>
          <el-radio :label="4">未通过</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        prop="rate"
        v-if="state.form.flagPass === 4"
        label="评分"
        :rules="[{ required: true, message: '请选择', trigger: 'blur' }]"
      >
        <el-rate v-model="state.form.grade" :max="3" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input
          v-model="state.form.remark"
          placeholder="请填写备注"
          maxlength="50"
          show-word-limit
          type="textarea"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(form)"> 保存 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>

<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 15:10:07
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-27 16:40:07
 * @FilePath: \juyao-platform\src\views\rent\shopRent\dialog\detail\EditRentContractDateDialog.vue
 * @Description: 租赁合同-详情-合同详情-修改提前缴费时间
-->
<script lang="ts" setup>
import { editLeasePaymentDay } from '@/api/shopRent'
const props = defineProps({
  // 合同id
  contractId: {
    type: Number,
    required: true,
  },
  // 提前缴费天数
  forwardDay: {
    type: Number,
    required: true,
  },
})
const state = reactive({
  visible: true,
  submitLoading: false,
  form: {
    id: '',
    day: '',
  },
  rules: {
    day: [{ required: true, message: '请输入提前天数', trigger: 'blur' }],
  },
})
const emit = defineEmits(['determine', 'cancel'])
const formRul = ref()

state.form.id = ref(props.contractId)
state.form.day = ref(props.forwardDay)

// 提交
const onSubmit = (formRul) => {
  formRul.validate(async (valid) => {
    if (valid) {
      console.log('params:', state.form)
      const res = await editLeasePaymentDay(state.form.id, state.form.day)
      if (res.code === 200) {
        emit('determine')
        emit('cancel')
      }
    }
  })
}
// 取消
const onCancel = () => {
  emit('cancel')
}
</script>
<template>
  <el-dialog v-model="state.visible" title="变更提前缴费时间" :before-close="onCancel" width="400px">
    <el-form ref="formRul" :model="state.form" :rules="state.rules" label-width="100px">
      <el-form-item label="提前天数" prop="day" :rules="[{ required: true, message: '请选择', trigger: 'blur' }]">
        <!-- v-interage -->
        <el-input v-model="state.form.day" placeholder clearable />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.submitLoading" @click="onSubmit(formRul)">确定</el-button>
    </template>
  </el-dialog>
</template>

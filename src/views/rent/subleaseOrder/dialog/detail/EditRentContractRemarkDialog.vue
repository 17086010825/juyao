<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 15:32:03
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-27 16:40:53
 * @FilePath: \juyao-platform\src\views\rent\shopRent\dialog\detail\EditRentContractRemarkDialog.vue
 * @Description: 租赁合同-详情-合同详情-变更备注
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { editLeaseRemark } from '@/api/shopRent'
const props = defineProps({
  // 合同id
  contractId: {
    type: Number,
    required: true,
  },
  // 备注信息
  remark: {
    type: String,
    required: true,
  },
})
const state = reactive({
  visible: true,
  submitLoading: false,
  form: {
    id: '',
    remark: '',
  },
})
const emit = defineEmits(['determine', 'cancel'])
const formRul = ref()

state.form.id = ref(props.contractId)
state.form.remark = ref(props.remark)

const onSubmit = (formRul) => {
  formRul.validate(async (valid) => {
    if (valid) {
      state.submitLoading = true
      const res = await editLeaseRemark(state.form.id, state.form.remark)
      if (res.code === 200) {
        state.submitLoading = false
        ElMessage.success('修改成功')
        emit('determine')
        emit('cancel')
      }
    }
  })
}
const onCancel = () => {
  emit('cancel')
}
</script>
<template>
  <el-dialog v-model="state.visible" title="变更备注信息" :before-close="onCancel" width="400px">
    <el-form ref="formRul" :model="state.form" label-width="100px">
      <el-form-item
        label="备注信息"
        prop="remark"
        :rules="[{ required: true, message: '请输入备注信息', trigger: 'blur' }]"
      >
        <el-input v-model="state.form.remark" type="textarea" autosize placeholder="请输入备注信息" clearable />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.submitLoading" @click="onSubmit(formRul)">确定</el-button>
    </template>
  </el-dialog>
</template>

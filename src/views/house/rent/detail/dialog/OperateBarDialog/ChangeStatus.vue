<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-04 16:08:55
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-21 15:21:47
 * @FilePath: \juyao-platform\src\views\house\rent\detail\dialog\OperateBarDialog\ChangeStatus.vue
 * @Description: 变更状态
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { changeStatus } from '@/api/house/rent/operate'
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  id: String, //房源id
})
const emit = defineEmits(['onCancel', 'refresh'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  option: [],
  form: {
    status: '',
  },
})
const rules = reactive({
  status: [{ required: true, message: '请选择变更状态', trigger: 'change' }],
})

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      changeStatus(props.id, state.form.status).then(() => {
        ElMessage.success('变更成功')
        emit('onCancel')
        emit('refresh')
      })
    }
  })
}
setTimeout(() => {
  enumMap.value['HouseStateEnum'].forEach((i) => {
    if ([3, 4, 5].includes(i.code)) {
      state.option.push(i)
    }
  })
})

initEnum()
</script>
<template>
  <el-dialog v-model="state.visible" title="变更状态" width="600px" :before-close="onCancel">
    <el-form ref="ruleFormRef" :model="state.form" :rules="rules" label-width="120px">
      <el-form-item label="变更状态为" prop="status">
        <el-select v-model="state.form.status" placeholder="请选择">
          <el-option
            v-for="item in enumMap['HouseStateChangeEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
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
<style lang="scss" scoped>
.tung-box {
  display: flex;
}
</style>

<!--
 * @Description:复开
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-21 16:59:27
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-12 10:42:51
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as DeptType from '../types'
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import { isLoading as loading } from '@/utils/http'

const { requestSaveRestartStore, closeDeptRestartDialog } = useDepartmentStore()

const props = defineProps({
  row: Object as PropType<DeptType.SaveRestartForm>,
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  id: props.row.id,
  version: props.row.version,
  deptStartTime: null,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveRestartStore(formState)
    }
  })
}
</script>

<template>
  <el-dialog
    :model-value="true"
    draggable
    width="400px"
    title="复开"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :before-close="closeDeptRestartDialog"
  >
    <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
      <el-form-item
        label="选择时间"
        prop="deptStartTime"
        :rules="[
          {
            required: true,
            message: '请选择复开时间',
            trigger: 'change',
          },
        ]"
      >
        <el-date-picker
          v-model="formState.deptStartTime"
          type="date"
          placeholder="请选择复开时间"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          style="width: 240px"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="closeDeptRestartDialog">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.map-location-icon {
  font-size: 1.5rem;
  cursor: pointer;
}
</style>

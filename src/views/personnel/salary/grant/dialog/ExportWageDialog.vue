<!--
 * @Description: 工资发放-导出全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-18 21:13:41
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 21:36:44
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import useExportWageDialog from '@/views/personnel/salary/grant/hook/useExportWageDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 审核id
  listId: {
    type: String,
    default: null,
  },
  // 版本号
  version: {
    type: Number,
    default: 0,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  checkedList: [],
  batchNoList: [],
})

const { init, submitForm, closeExportWageDialog } = useExportWageDialog(
  props,
  formState,
)

onMounted(() => {
  init()
})
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="工资导出"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeExportWageDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="40px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item
          prop="checkedList"
          :rules="[
            {
              required: true,
              message: '请选择要导出的批次号',
              trigger: 'change',
            },
          ]"
        >
          <el-checkbox-group
            v-model="formState.checkedList"
            class="check-batch-box"
          >
            <el-checkbox
              v-for="item in formState.batchNoList"
              :key="item"
              :label="item"
              >{{ `发放批次号：${item}` }}</el-checkbox
            >
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeExportWageDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef, emits)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.check-batch-box {
  display: flex;
  flex-direction: column;
}
</style>

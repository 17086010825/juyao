<!--
 * @Description: 重新结算
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 15:18:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 08:57:28
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useRules from '@/hook/useRules'
import type * as SettlementType from '@/views/personnel/salary/settlement/types'
import { isLoading as loading } from '@/utils/http'
import useSettlementAgainDialog from '@/views/personnel/salary/settlement/hook/useSettlementAgainDialog'

const formRule = useRules()
const { closeSettlementDialog, requestSubmitSettlement } =
  useSettlementAgainDialog()
const emits = defineEmits(['close', 'submit'])
const batchList = ref([])
const ruleFormRef = ref<FormInstance>()
const formState = reactive<SettlementType.SettlementDialogForm>({
  id: null,
  list: [],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      requestSubmitSettlement(formState, emits)
    }
  })
}

onMounted(() => {
  // TOOD:获取数据？
  batchList.value = [
    {
      id: '1',
      label: '工资批次号：202312121',
    },
    {
      id: '2',
      label: '工资批次号：202312122',
    },
  ]
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="请选择重新结算的工资条"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSettlementDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="110px"
        class="jy-form"
        :model="formState"
      >
        <div v-if="batchList?.length > 1" class="tip-info">
          存在多工资批次可重新结算并且选择了较前一条时,如果某条工资状态因不符合发放条件被踢出该工资条。在下一周期符合发放条件,需要重新计算下一个工资条才会被结算出来
        </div>
        <el-form-item
          label-width="0"
          prop="list"
          :rules="[
            {
              required: true,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <el-checkbox-group v-model="formState.list" class="checkbox-box">
            <el-checkbox
              v-for="item in batchList"
              :key="item.id"
              :label="item.id"
              >{{ item.label }}</el-checkbox
            >
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeSettlementDialog(emits)">取 消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.tip-info {
  color: #f44336;
  padding-bottom: 10px;
}
.checkbox-box {
  display: flex;
  flex-direction: column;
}
</style>

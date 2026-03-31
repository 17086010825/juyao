<!--
 * @Description: 不予发放
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 13:24:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 18:11:11
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useRules from '@/hook/useRules'
import type * as PerformanceType from '@/views/personnel/salary/performance/types'
import { isLoading as loading } from '@/utils/http'
import { getTreeNodePath } from '@/utils/utils'
import usePerformanceRejectDialog from '@/views/personnel/salary/performance/hook/usePerformanceRejectDialog'

const formRule = useRules()
const { closePerformanceRejectDialog, requestSubmitReject } =
  usePerformanceRejectDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 业绩
  list: {
    type: Array,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  list: [] as PerformanceType.NotGrantList[],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      requestSubmitReject(formState.list, emits)
    }
  })
}

onMounted(() => {
  // @ts-ignore
  formState.list = (props.list || []).map((v: any) => ({
    infoId: v.id,
    shareUserName: v.shareUserName,
    wage: v.wage,
    dealCode: v.dealCode,
    businessVoucherCode: v.businessVoucherCode,
    applyCause: null,
    applyType: 2,
  }))
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="1160px"
      title="不予发放"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closePerformanceRejectDialog(emits)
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
        <el-row :gutter="20" class="row-header">
          <el-col :span="3">姓名</el-col>
          <el-col :span="5">交易编号</el-col>
          <el-col :span="5">业务项目单编号</el-col>
          <el-col :span="3">工资</el-col>
          <el-col :span="8">不予发放理由</el-col>
        </el-row>
        <el-row
          v-for="(item, index) in formState.list"
          :key="index"
          class="row-list-item"
          :gutter="20"
        >
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.shareUserName'"
            >
              {{ formState.list[index].shareUserName }}
            </el-form-item>
          </el-col>

          <el-col :span="5">
            <el-form-item label-width="0" :prop="'list.' + index + '.dealCode'">
              {{ formState.list[index].dealCode }}
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.businessVoucherCode'"
            >
              {{ formState.list[index].businessVoucherCode }}
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label-width="0" :prop="'list.' + index + '.wage'">
              {{ formState.list[index].wage }}
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.applyCause'"
              :rules="[
                {
                  required: true,
                  message: '请输入不予发放理由',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.list[index].applyCause"
                type="text"
                show-word-limit
                maxlength="100"
                placeholder="请输入不予发放理由"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closePerformanceRejectDialog(emits)"
            >取消</el-button
          >
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.row-header {
  padding-bottom: 10px;
  border-bottom: 1px solid #ccc;
}
.row-list-item {
  margin-top: 6px;
  border-bottom: 1px solid #ccc;
  height: 50px;
}
</style>

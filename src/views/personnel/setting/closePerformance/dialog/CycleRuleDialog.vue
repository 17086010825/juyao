<!--
 * @Description: 结算周期-周期规则设置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-28 16:33:27
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 13:38:58
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CycleType from '@/views/personnel/setting/closePerformance/types'
import useCycleRuleDialog from '@/views/personnel/setting/closePerformance/hook/useCycleRuleDialog'
import { isLoading as loading } from '@/utils/http'

const emits = defineEmits(['close', 'submit'])
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CycleType.CreateCycleRuleForm>({
  ruleType: 1,
  periodDays: null,
})

const {
  enumMap,
  initEnums,
  cycleState,
  closeDialog,
  submitForm,
  handleQueryRules,
} = useCycleRuleDialog(formState)

onMounted(async () => {
  await initEnums()
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="周期规则设置"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="100px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item
          label="周期类型"
          prop="ruleType"
          :rules="[
            {
              required: true,
              message: '请选择周期类型',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.ruleType"
            placeholder="请选择"
            filterable
            class="jy-el-select"
            @change="handleQueryRules"
          >
            <el-option label="月" :value="1" />
            <el-option label="周" :value="2" />
            <el-option label="自然日" :value="3" />
          </el-select>
        </el-form-item>
        <!-- 月起始日 -->
        <el-form-item
          v-if="formState.ruleType === 1"
          label="起始日"
          prop="periodDays"
          :rules="[
            {
              required: true,
              message: '请选择起始日',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.periodDays"
            placeholder="请选择起始日"
            filterable
            class="jy-el-select"
            @change="handleQueryRules"
          >
            <el-option
              v-for="item in enumMap['WageDayOfMonthEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <!-- 周起始日 -->
        <el-form-item
          v-if="formState.ruleType === 2"
          label="起始日"
          prop="periodDays"
          :rules="[
            {
              required: true,
              message: '请选择起始日',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.periodDays"
            placeholder="请选择起始日"
            filterable
            class="jy-el-select"
          >
            <el-option
              v-for="item in enumMap['WageWeekDayEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="formState.ruleType === 3"
          label="周期天数"
          prop="periodDays"
          :rules="[
            {
              required: true,
              message: '请输入周期天数',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model.number="formState.periodDays"
            v-number="0"
            placeholder="请输入周期天数"
          />
        </el-form-item>
        <el-form-item label-width="40">
          <!-- 周期类型：月 -->
          <div class="info-wrap" v-if="formState.ruleType === 1">
            <div class="danger-text">
              如果当前最后一个批次截止日至下一个周期第一天不相连，系统会将此段时间生成一个批次
            </div>
            <div>起始日期: {{ cycleState.startingDate }}</div>
            <div>当前批次截止日: {{ cycleState.currentEndDate }}</div>
            <div>系统会默认生成一条批次: {{ cycleState.autoCreatePeriod }}</div>
          </div>
          <!-- 周期类型：周 -->
          <div class="info-wrap" v-if="formState.ruleType === 2">
            <div class="danger-text">
              如果当前最后一个批次截止日至下一个周期第一天不相连，系统会将此段时间生成一个批次
            </div>
            <div>起始日期: {{ cycleState.startingDate }}</div>
            <div>当前批次截止日: {{ cycleState.currentEndDate }}</div>
            <div>系统会默认生成一条批次: {{ cycleState.autoCreatePeriod }}</div>
          </div>
          <!-- 周期类型：自然日 -->
          <div class="info-wrap" v-if="formState.ruleType === 3">
            <div class="danger-text">
              最后一个批次截止日的第二天开始设置的规则生成周期
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取 消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef, emits)"
            >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.info-wrap {
  background: rgba(239, 239, 239, 0.5);
  padding: 10px;
  .danger-text {
    color: rgb(189, 49, 36);
  }
}
:deep(.el-dialog__body) {
  padding-bottom: 0;
}
</style>

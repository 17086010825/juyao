<!--
 * @Description: 工资互转
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 10:38:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 16:53:27
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useRules from '@/hook/useRules'
import type * as PerformanceType from '@/views/personnel/salary/performance/types'
import { isLoading as loading } from '@/utils/http'
import { getTreeNodePath } from '@/utils/utils'
import usePerformanceConvertDialog from '@/views/personnel/salary/performance/hook/usePerformanceConvertDialog'

const formRule = useRules()
const { closePerformanceConvertDialog, requestSubmitConvert } =
  usePerformanceConvertDialog()
const emits = defineEmits(['close', 'submit'])

const props = defineProps({
  // 互转的业绩
  list: {
    type: Array,
    default: () => [],
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  list: [] as PerformanceType.ConvertList[],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState.list)
      requestSubmitConvert(formState.list, emits)
    }
  })
}

const handleUserFormat = (result, index) => {
  formState.list[index].acceptUserId = result.id
}

onMounted(() => {
  // @ts-ignore
  formState.list = (props.list || []).map((v: any) => ({
    infoId: v.id,
    shareUserName: v.shareUserName,
    wage: v.wage,
    dealCode: v.dealCode,
    businessVoucherCode: v.businessVoucherCode,
    operateSum: null,
    acceptUserId: null,
    acceptUserIdList: [],
    applyCause: null,
    applyType: 3,
  }))
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="1260px"
      title="工资互转"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closePerformanceConvertDialog(emits)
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
          <el-col :span="2">姓名</el-col>
          <el-col :span="2">工资</el-col>
          <el-col :span="3">交易编号</el-col>
          <el-col :span="3">业务项目单编号</el-col>
          <el-col :span="4">转出金额</el-col>
          <el-col :span="5">接收人</el-col>
          <el-col :span="5">互转理由</el-col>
        </el-row>
        <el-row
          v-for="(item, index) in formState.list"
          :key="index"
          class="row-list-item"
          :gutter="20"
        >
          <el-col :span="2">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.shareUserName'"
            >
              {{ formState.list[index].shareUserName }}
            </el-form-item>
          </el-col>
          <el-col :span="2">
            <el-form-item label-width="0" :prop="'list.' + index + '.wage'">
              {{ formState.list[index].wage }}
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label-width="0" :prop="'list.' + index + '.dealCode'">
              {{ formState.list[index].dealCode }}
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.businessVoucherCode'"
            >
              {{ formState.list[index].businessVoucherCode }}
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.operateSum'"
              :rules="
                formRule.numberRule({
                  required: true,
                  message: '请输入转出金额',
                  max: Number(formState.list[index].wage),
                })
              "
            >
              <el-input
                v-model="formState.list[index].operateSum"
                v-number="2"
                placeholder="请输入转出金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'list.' + index + '.acceptUserIdList'"
              :rules="[
                {
                  required: true,
                  message: '请选择接收人',
                  trigger: 'change',
                },
              ]"
            >
              <PeopleSearch
                v-model="formState.list[index].acceptUserIdList"
                has-format
                placeholder="请选择接收人"
                @format="handleUserFormat($event, index)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.applyCause'"
              :rules="[
                {
                  required: true,
                  message: '请输入互转理由',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.list[index].applyCause"
                type="text"
                show-word-limit
                maxlength="100"
                placeholder="请输入互转理由"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closePerformanceConvertDialog(emits)"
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

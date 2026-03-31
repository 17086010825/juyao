<!--
 * @Description: 变更付款银行
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 20:37:53
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 21:47:56
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as GrantType from '@/views/personnel/salary/grant/types'
import { isLoading as loading } from '@/utils/http'
import useChangePayeeBankDialog from '@/views/personnel/salary/grant/hook/useChangePayeeBankDialog'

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
const formState = reactive<GrantType.ChangePayeeBankForm>({
  id: props.listId,
  version: 0,
  bankId: null,
})

const { init, submitForm, enumMap, closeChangePayeeBankDialog } =
  useChangePayeeBankDialog(props, formState)

onMounted(() => {
  init()
})
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="变更付款银行"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeChangePayeeBankDialog(emits)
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
        <el-form-item
          label="付款银行"
          prop="bankId"
          :rules="[
            {
              required: true,
              message: '请选择付款银行',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.bankId"
            placeholder="请选择付款银行"
            class="jy-el-select"
          >
            <el-option
              v-for="item in enumMap['BankEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeChangePayeeBankDialog(emits)">取消</el-button>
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

<style lang="scss" scoped></style>

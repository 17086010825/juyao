<!--
 * @Description: 工资收回-新增Dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 16:32:50
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 14:46:13
-->
<script setup lang="ts">
import type * as RetrieveType from '@/views/personnel/salary/retrieve/types'
import useAddRetrieveDialog from '@/views/personnel/salary/retrieve/hook/useAddRetrieveDialog'
import { isLoading as loading } from '@/utils/http'
import type { FormInstance } from 'element-plus'

const emits = defineEmits(['emits'])
const ruleFormRef = ref<FormInstance>()
const formState = reactive<RetrieveType.AddRetrieveForm>({
  userId: null,
  userIdList: [],
  settleModes: null,
  bankId: null,
  bankMsg: null,
  bankCard: null,
  paySum: null,
  serialNumber: null,
  remark: null,
})
const { init, enumMap, submitForm, closeDialog, handleFormatBankInfo } =
  useAddRetrieveDialog(formState, emits)

onMounted(() => {
  init()
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="新增工资收回"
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
          label="人员信息"
          prop="userIdList"
          :rules="[
            {
              required: true,
              message: '请选择人员',
              trigger: 'blur',
            },
          ]"
        >
          <PeopleSearch
            has-format
            v-model="formState.userIdList"
            @format="(res) => (formState.userId = res.id)"
          />
        </el-form-item>
        <el-form-item
          label="结算方式"
          prop="settleModes"
          :rules="[
            {
              required: true,
              message: '请选择结算方式',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.settleModes"
            placeholder="请选择"
            filterable
            class="jy-el-select"
          >
            <el-option
              v-for="item in enumMap['CollectPayMethodEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="银行信息"
          prop="bankId"
          :rules="[
            {
              required: true,
              message: '请选择银行信息',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.bankId"
            placeholder="请选择"
            filterable
            class="jy-el-select"
            @change="handleFormatBankInfo"
          >
            <el-option
              v-for="item in enumMap['BankEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="交款金额"
          prop="paySum"
          :rules="[
            {
              required: true,
              message: '请输入交款金额',
              trigger: 'blur',
            },
          ]"
        >
          <el-input v-model="formState.paySum" placeholder="请输入交款金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item
          label="流水号"
          prop="serialNumber"
          :rules="[
            {
              required: true,
              message: '请输入流水号',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="formState.serialNumber"
            placeholder="请输入流水号"
          />
        </el-form-item>
        <el-form-item
          label="备注"
          prop="remark"
          :rules="[
            {
              min: 0,
              max: 100,
              message: '最多只能输入100个字符',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="formState.remark"
            type="textarea"
            placeholder="请输入备注"
            :autosize="{ minRows: 4, maxRows: 6 }"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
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

<style lang="scss" scoped></style>

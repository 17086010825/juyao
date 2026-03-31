<!--
 * @Description: 写跟进Dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 11:06:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-14 08:29:55
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import dayjs from 'dayjs'
import useWriteFollowDialog from '@/views/customer/source/management/hook/useWriteFollowDialog'
import { isLoading as loading } from '@/utils/http'

const { enumMap, initEnums, requestSaveWriteFollow, closeWriteFollowDialog } = useWriteFollowDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.WriteFollowForm>({
  guestId: null,
  demandId: null,
  followTime: null,
  followType: null,
  followStageType: null,
  followRemark: null,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveWriteFollow(formState, emits)
    }
  })
}

const initFormState = () => {
  formState.guestId = props.guestId
  formState.demandId = props.demandId
  formState.followTime = dayjs().format('YYYY-MM-DD HH:mm:ss')
}

const init = () => {
  initEnums()
  initFormState()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="写跟进"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeWriteFollowDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="跟进时间"
          prop="followTime"
          :rules="[
            {
              required: true,
              message: '请选择跟进时间',
              trigger: 'blur',
            },
          ]"
        >
          <el-date-picker
            v-model="formState.followTime"
            type="datetime"
            placeholder="请选择跟进时间"
            format="YYYY/MM/DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
          />
        </el-form-item>
        <el-form-item
          label="跟进方式"
          prop="followType"
          :rules="[
            {
              required: true,
              message: '请选择跟进方式',
              trigger: 'change',
            },
          ]"
        >
          <el-select v-model="formState.followType" placeholder="请选择跟进方式" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['follow_type']" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item
          label="沟通阶段"
          prop="followStageType"
          :rules="[
            {
              required: true,
              message: '请选择沟通阶段',
              trigger: 'change',
            },
          ]"
        >
          <el-select v-model="formState.followStageType" placeholder="请选择沟通阶段" filterable class="jy-el-select">
            <el-option
              v-for="item in enumMap['follow_stage_type']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="跟进内容"
          prop="followRemark"
          :rules="[
            {
              required: true,
              trigger: 'blur',
              message: '请输入跟进内容',
            },
            {
              min: 1,
              max: 1000,
              trigger: 'blur',
              message: '1~1000个字符',
            },
          ]"
        >
          <el-input
            v-model="formState.followRemark"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请输入跟进内容"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeWriteFollowDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>

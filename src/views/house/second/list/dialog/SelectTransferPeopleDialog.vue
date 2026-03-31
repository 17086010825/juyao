<!--
 * @Description: 二手房源-转移房源：选择接收人
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-06 19:17:07
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-18 11:10:50
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as SecondHouseType from '@/views/house/second/list/types'
import { isLoading as loading } from '@/utils/http'
import useSelectTransferPeopleDialog from '@/views/house/second/list/hook/useSelectTransferPeopleDialog'

const { requestSaveTransfer, closeSelectTransferPeopleDialog } = useSelectTransferPeopleDialog()

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 选择的房源id
  secondIds: {
    type: Array as PropType<string[]>,
    required: true,
  },
  // 选择的房源中是否存在私盘
  hasPrivate: {
    type: Boolean,
    default: false,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<SecondHouseType.TransferPeopleForm>({
  // 转移房源id集合
  secondIds: props.secondIds,
  // 房源接收人id
  receiveUserId: null,
  receiveUserIds: [],
})
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveTransfer(formState, emits)
    }
  })
}

watch(
  () => formState.receiveUserIds,
  (nVal) => {
    formState.receiveUserId = nVal?.length > 0 ? nVal[nVal.length - 1] : null
  }
)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="选择接收人"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSelectTransferPeopleDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="房源接收人"
          prop="receiveUserIds"
          :rules="[
            {
              required: true,
              message: '请选房源接收人',
              trigger: 'change',
            },
          ]"
        >
          <PeopleSearch ref="peopleSearchRef" v-model="formState.receiveUserIds" />
          <span v-if="hasPrivate" class="jy-font-color-red">提示：您转移的房源中存在私盘</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeSelectTransferPeopleDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">提交</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>

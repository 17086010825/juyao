<!--
 * @Description: 开户行新增
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import {
  bankBranchDelete,
  bankBranchSave,
  bankBranchSee,
  bankBranchUpdate,
  bankSave,
  bankSee,
  bankUpdate,
} from '@/api/backmanagement'
import { storeToRefs } from 'pinia'
import { useBankStore } from '@/views/backmanagement/config/bank/store/usePageStore'
const { bankId } = storeToRefs(useBankStore())
const props = defineProps({
  dialogType: {
    type: String as PropType<'new' | 'edit'>,
    default: 'new',
  },
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const formData = reactive({
  bankName: '',
  bankCode: '',
  version: 0,
  bankId,
})
const rules = {
  bankName: [{ required: true, message: '请输入开户银行名称', trigger: ['change', 'blur'] }, {}],
  bankCode: [{ required: true, message: '请选择开户行编码', trigger: ['change', 'blur'] }],
}

function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return errorMessage('请检查必填项')
    if (props.dialogType === 'new') {
      onSave()
    }
    if (props.dialogType === 'edit') {
      onEdit()
    }
  })
}

async function onSave() {
  await bankBranchSave(formData)
  successMessage('保存成功')
  emits('complete')
}

async function onEdit() {
  await bankBranchUpdate(formData)
  successMessage('更新成功')
  emits('complete')
}

async function init() {
  if (props.dialogType === 'edit') {
    const res = await bankBranchSee(props.row)
    Object.assign(formData, res.data || {})
  }
}

init()
</script>
<template>
  <div>
    <el-dialog
      width="400"
      :title="props.dialogType === 'edit' ? '编辑' : '新增'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <el-form-item label="开户行名称" prop="bankName">
          <el-input v-model="formData.bankName" placeholder="请输入开户行名称" />
        </el-form-item>
        <el-form-item label="开户行编码" prop="bankCode">
          <el-input v-model="formData.bankCode" placeholder="请选择开户行编码" />
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>

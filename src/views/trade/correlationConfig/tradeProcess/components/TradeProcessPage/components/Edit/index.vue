<!--
 * @Description: 新增交易流程
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import {
  dealConfigFlowsDetail,
  dealConfigFlowsSave,
  dealConfigFlowsUpdate,
} from '@/api/trade'
import useEnum from '@/hook/useEnum'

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
const { enumMap, initEnum } = useEnum()
const formRef = ref()
const formData = reactive({
  flowName: '',
  dealType: '',
  ord: '',
})
const rules = {
  flowName: [
    { required: true, message: '请输入流程名称', trigger: ['change', 'blur'] },
    {},
  ],
  dealType: [
    { required: true, message: '请选择交易类型', trigger: ['change', 'blur'] },
  ],
  ord: [{ required: true, message: '请输入顺序', trigger: ['change', 'blur'] }],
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
  await dealConfigFlowsSave(formData)
  successMessage('保存成功')
  emits('complete')
}

async function onEdit() {
  await dealConfigFlowsUpdate(formData)
  successMessage('更新成功')
  emits('complete')
}

async function init() {
  if (props.dialogType === 'edit') {
    const res = await dealConfigFlowsDetail(props.row.id)
    console.log()
    Object.assign(formData, res.data || {})
  }
}

init()
initEnum()
</script>
<template>
  <div>
    <el-dialog
      width="400"
      :title="props.dialogType === 'edit' ? '修改交易流程' : '新增交易流程'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form
        ref="formRef"
        label-width="100px"
        :model="formData"
        :rules="rules"
      >
        <el-form-item label="流程名称" prop="flowName">
          <el-input
            v-model="formData.flowName"
            maxlength="50"
            placeholder="请输入流程名称"
          />
        </el-form-item>
        <el-form-item label="交易类型" prop="dealType">
          <el-select
            v-model="formData.dealType"
            class="w-100"
            placeholder="请选择交易类型"
          >
            <el-option
              v-for="item in enumMap['DealTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="ord">
          <el-input
            v-model="formData.ord"
            v-number
            maxlength="4"
            placeholder="数字越小越靠前"
          />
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

<!--
 * @Description: 设置模板锚点字段值
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-30 10:45:35
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 19:16:38
-->

<script setup lang="ts">
// import Tinymce from '@/components/Tinymce/BillsConfig.vue'

import useEnum from '@/hook/useEnum'
import { useTemplateContractStore } from '@/views/trade/correlationConfig/contractTemplate/store/useTemplateContractStore'
import { storeToRefs } from 'pinia'
import { errorMessage } from '@/utils/message'

const props = defineProps({
  row: {
    required: true,
    type: Object,
  },
})
const emits = defineEmits(['close', 'complete'])
const { bindValueList, fields } = storeToRefs(useTemplateContractStore())
const { getColEnum } = useTemplateContractStore()
const { enumMap, initEnum } = useEnum()
const formRef = ref()
const form = reactive<BindValue>({
  label: '',
  flagRequired: 0,
  inputType: 'input',
  value: '',
  relationField: '',
  relationType: '',
  enumType: '',
  changeValue: '',
  code: '',
  dataId: null,
  sealFlag: null,
  multiple: 0,
})
function onClose() {
  emits('close')
}

function onComplete() {
  if (
    fields.value.some((e) => e.code === form.code && e.dataId !== form.dataId)
  ) {
    return errorMessage('该字段已存在请重新选择!')
  }
  formRef.value.validate((flag) => {
    if (!flag) return
    emits('complete', form)
  })
}
function init() {
  if (props.row.dataId) {
    Object.assign(form, props.row)
  }
}

function onChange(data) {
  form.label = unref(bindValueList).find((e) => e.code === data).label
  form.sealFlag = unref(bindValueList).find((e) => e.code === data).sealFlag
}
init()
initEnum()
getColEnum()
</script>

<template>
  <el-dialog
    :model-value="true"
    :before-close="onClose"
    title="设置字段值"
    width="400px"
  >
    <el-form ref="formRef" :model="form" :label-width="100">
      <el-form-item label="字段值" prop="code">
        <el-select
          v-model="form.code"
          placeholder="请选择"
          filterable
          @change="onChange"
        >
          <el-option
            v-for="item in bindValueList"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="必填" prop="flagRequired">
        <el-radio-group v-model="form.flagRequired">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="输入框类型" prop="inputType">
        <el-radio-group v-model="form.inputType">
          <el-radio label="input">输入框</el-radio>
          <el-radio label="select">选择框</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否多选" prop="multiple">
        <el-radio-group v-model="form.multiple">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        v-if="form.inputType === 'select'"
        label="内容配置项"
        prop="inputType"
      >
        <InputBox
          :formData="form"
          :options="enumMap['TemplateFieldEnum']"
          idKey="enumType"
          type="select"
        />
      </el-form-item>
    </el-form>
    <footer>
      <el-button @click="onClose">取 消</el-button>
      <el-button type="primary" @click="onComplete">确定</el-button>
    </footer>
  </el-dialog>
</template>

<style lang="scss" scoped></style>

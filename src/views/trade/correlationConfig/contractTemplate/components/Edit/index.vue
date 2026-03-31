<!--
 * @Description: 合同模板新增/修改
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-30 09:13:44
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-24 20:08:02
-->
<script setup lang="ts">
import { useSave } from './hook/useSave'
import Tinymce from '@/components/Tinymce/index.vue'
import useEnum from '@/hook/useEnum'

const props = defineProps({
  type: {
    type: String as PropType<'new' | 'edit'>,
    default: 'new',
  },
  title: {
    type: String,
    default: '新增',
  },
  data: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])

const { enumMap, initEnum } = useEnum()
const formRef = ref()
const { form, onInit, onClose, onComplete, isReady } = useSave(
  props,
  emits,
  formRef,
)
onInit()
initEnum()
onUpdated(() => {})
</script>
<template>
  <el-dialog
    :model-value="true"
    :title="props.title"
    width="1000px"
    :before-close="onClose"
  >
    <div v-loading="!isReady">
      <el-form ref="formRef" flex="inline" :model="form" label-width="100px">
        <el-form-item
          label="模板名称"
          prop="templateName"
          :rules="[
            { required: true, message: '请输入模板名称', trigger: 'blur' },
          ]"
        >
          <el-input
            v-model="form.templateName"
            class="w-full"
            maxlength="50"
            placeholder="请输入模板名称"
          />
        </el-form-item>
        <el-form-item
          label="交易类型"
          prop="dealType"
          :rules="[
            {
              required: true,
              message: '请选择所属交易类型',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            class="w-full"
            v-model="form.dealType"
            placeholder="请选择"
          >
            <el-option
              v-for="item in enumMap['DealTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="合同类型"
          prop="contractType"
          :rules="[
            {
              required: true,
              message: '请选择所属合同类型',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            class="w-full"
            v-model="form.contractType"
            placeholder="请选择"
          >
            <el-option
              v-for="item in enumMap['ContractTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div style="min-height: 600px">
        <tinymce v-if="isReady" v-model="form.templateContent" :height="500" />
      </div>
    </div>
    <div class="flex justify-end gap-10px mt-20px">
      <el-button @click="onClose">取 消</el-button>
      <el-button type="primary" @click="onComplete">确定</el-button>
    </div>
  </el-dialog>
</template>

<style lang="scss" scoped></style>

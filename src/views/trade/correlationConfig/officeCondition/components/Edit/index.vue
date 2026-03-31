<!--
 * @Description: 新增办件情况
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 15:09:10
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
import useRules from '@/hook/useRules'
import {
  dealConfigHandlerConditionsSave,
  dealConfigHandlerConditionsSee,
  dealConfigHandlerConditionsUpdate,
} from '@/api/trade'
const Rule = useRules()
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
  handlerName: '',
  enumMap: '',
  sort: '',
  status: 1,
})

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
  successMessage('保存成功')
  await dealConfigHandlerConditionsSave(formData)
  emits('complete')
}

async function onEdit() {
  successMessage('更新成功')
  await dealConfigHandlerConditionsUpdate(formData)
  emits('complete')
}

async function init() {
  initEnum()
  if (props.dialogType === 'edit') {
    const res = await dealConfigHandlerConditionsSee(props.row.id)
    Object.assign(formData, res.data)
    //..
  }
}

init()
</script>
<template>
  <div>
    <el-dialog
      center
      width="500"
      :title="props.dialogType === 'edit' ? '编辑办件情况' : '新增办件情况'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form ref="formRef" label-width="140px" :model="formData">
        <el-form-item
          label="办件名称"
          prop="handlerName"
          :rules="Rule.chineseLetterNumberRule({ required: true, message: '请输入办件名称' })"
        >
          <el-input v-model="formData.handlerName" maxlength="50" placeholder="请输入办件名称" />
        </el-form-item>
        <el-form-item
          label="交易类型"
          prop="dealType"
          :rules="[{ required: true, message: '请选择交易类型', trigger: ['blur', 'change'] }]"
        >
          <el-select v-model="formData.dealType" class="w-100" placeholder="请选择交易类型">
            <el-option
              v-for="item in enumMap['DealTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="formData.sort" v-number maxlength="4" placeholder="数字越小越靠前" />
        </el-form-item>
        <el-form-item
          label="状态"
          prop="status"
          :rules="[{ required: true, message: '请选择状态', trigger: ['blur', 'change'] }]"
        >
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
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

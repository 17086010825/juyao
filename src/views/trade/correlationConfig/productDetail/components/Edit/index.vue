<!--
 * @Description: 新增流程节点
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 15:09:22
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
import { dealConfigProjectsSave, dealConfigProjectsSee, dealConfigProjectsUpdate } from '@/api/trade'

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
const { enumMap, initEnum } = useEnum()
const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const formData = reactive({
  dealType: '',
  projectType: '',
  projectDetailName: '',
  flagCollection: '',
  flagCostExpend: '',
  expendType: '',
  flagDefault: 0,
  version: 0,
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
  await dealConfigProjectsSave(formData)
  emits('complete')
}

async function onEdit() {
  successMessage('更新成功')
  await dealConfigProjectsUpdate(formData)
  emits('complete')
}

async function init() {
  initEnum()
  if (props.dialogType === 'edit') {
    const res = await dealConfigProjectsSee(props.row.id)
    Object.assign(formData, res.data ?? {})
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
      :title="props.dialogType === 'edit' ? '编辑项目明细' : '新增项目明细'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form ref="formRef" label-width="140px" :model="formData">
        <el-form-item
          label="交易类型"
          prop="dealType"
          :rules="[{ required: true, message: '请选择交易类型', trigger: ['change', 'blur'] }]"
        >
          <el-select v-model="formData.dealType" class="w-100" placeholder="请选择">
            <el-option
              v-for="item in enumMap['DealTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="项目类型"
          prop="projectType"
          :rules="[{ required: true, message: '请选择项目类型', trigger: ['change', 'blur'] }]"
        >
          <el-radio-group v-model="formData.projectType" class="gap-20px flex">
            <el-radio v-for="item in enumMap['ProjectTypeEnum']" :key="item.code" :label="item.code" size="large">{{
              item.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="项目明细"
          prop="projectDetailName"
          :rules="[{ required: true, message: '请填写项目明细', trigger: ['change', 'blur'] }]"
        >
          <el-input v-model="formData.projectDetailName" :maxlength="50" placeholder="请输入流程名称" />
        </el-form-item>
        <el-form-item
          label="是否默认"
          prop="flagDefault"
          :rules="[{ required: true, message: '请选择是否默认', trigger: ['change', 'blur'] }]"
        >
          <el-radio-group v-model="formData.flagDefault" class="gap-50px flex">
            <el-radio :label="1" size="large">是</el-radio>
            <el-radio :label="0" size="large">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="属于业务收款"
          prop="flagCollection"
          :rules="[{ required: true, message: '是否属于业务收款', trigger: ['change', 'blur'] }]"
        >
          <el-radio-group v-model="formData.flagCollection" class="gap-50px flex">
            <el-radio :label="1" size="large">是</el-radio>
            <el-radio :label="0" size="large">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="属于成本支出"
          prop="flagCostExpend"
          :rules="[{ required: true, message: '是否属于成本支出', trigger: ['change', 'blur'] }]"
        >
          <el-radio-group v-model="formData.flagCostExpend" class="gap-50px flex">
            <el-radio :label="1" size="large">是</el-radio>
            <el-radio :label="0" size="large">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          v-if="formData.flagCostExpend === 1"
          label="支出类型"
          prop="expendType"
          :rules="[{ required: true, message: '请选择支出类型', trigger: ['change', 'blur'] }]"
        >
          <el-radio-group v-model="formData.expendType" class="gap-50px flex">
            <el-radio v-for="item in enumMap['ExpendTypeEnum']" :key="item.code" :label="item.code" size="large">{{
              item.label
            }}</el-radio>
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

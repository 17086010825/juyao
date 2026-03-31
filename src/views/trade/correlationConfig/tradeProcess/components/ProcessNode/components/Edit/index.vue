<!--
 * @Description: 新增流程节点
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
import { dealConfigNodesDetail, dealConfigNodesSave, dealConfigNodesUpdate } from '@/api/trade'

const props = defineProps({
  dialogType: {
    type: String as PropType<'new' | 'edit'>,
    default: 'new',
  },
  row: {
    type: Object as PropType<any>,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const { enumMap, initEnum } = useEnum()
const formRef = ref()
const formData = reactive({
  nodeName: '',
  dealType: '',
  nodePersonType: '',
  ord: '',
  status: '',
})
const rules = {
  nodeName: [{ required: true, message: '请输入节点名称', trigger: ['change', 'blur'] }, {}],
  dealType: [{ required: true, message: '请选择交易类型', trigger: ['change', 'blur'] }],
  nodePersonType: [{ required: true, message: '请选择负责人类型', trigger: ['change', 'blur'] }],
  status: [{ required: true, message: '请选择状态', trigger: ['change', 'blur'] }],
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
  await dealConfigNodesSave(formData)
  successMessage('保存成功')
  emits('complete')
}

async function onEdit() {
  await dealConfigNodesUpdate(formData)
  successMessage('更新成功')
  emits('complete')
}

async function init() {
  if (props.dialogType === 'edit') {
    const res = await dealConfigNodesDetail(props.row.id)
    Object.assign(formData, res.data)
  }
}

init()
initEnum()
</script>
<template>
  <div>
    <el-dialog width="400" title="新增交易流程" :model-value="true" :before-close="onClose">
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <el-form-item label="节点名称" prop="nodeName">
          <el-input v-model="formData.nodeName" :maxlength="50" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="交易类型" prop="dealType">
          <el-select v-model="formData.dealType" class="w-100" placeholder="请选择">
            <el-option
              v-for="item in enumMap['DealTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人类型" prop="nodePersonType">
          <el-select v-model="formData.nodePersonType" class="w-100" placeholder="请选择">
            <el-option
              v-for="item in enumMap['DealNodeCuratorEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="formData.status" class="w-100" placeholder="请选择">
            <el-option
              v-for="item in [
                { code: 1, label: '启用' },
                { code: 0, label: '禁用' },
              ]"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="ord">
          <el-input v-model="formData.ord" v-number :maxlength="4" placeholder="数字越小越靠前" />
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

<!--
 * @Description: 新增&&修改主材名称(一级二级树)
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 16:25:05
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-06 13:20:37
-->
<template>
  <div>
    <el-dialog v-model="state.visible" :title="title" :before-close="onCancel" width="400px">
      <el-form ref="form" :model="state.form" label-width="100px" :rules="rules">
        <el-form-item label="类别名称" prop="name">
          <el-input v-model="state.form.name" placeholder="请输入" clearable />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { isLoading as loading } from '@/utils/http'
import * as api from '@/api/renovation'
import { Message, successMessage } from '@/utils/message'

const props = defineProps({
  // dialog类型
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const emit = defineEmits(['determine', 'cancel'])
const state = reactive({
  visible: true,
  form: {},
  rules: {
    name: [{ required: true, message: '请输入类别名称', trigger: 'blur' }],
  },
})
const form = ref()
const title = computed(() => {
  const dict = {
    firstAdd: '新增',
    firstEdit: '编辑',
    secondEdit: '编辑',
  }
  return dict[props.type]
})

const initForm = () => {
  const { id = '', pid = '', tier = '', name = '' } = props.data
  if (['firstAdd', 'secondAdd'].includes(props.type)) {
    state.form = { tier, pid, name }
  }

  if (['firstEdit', 'secondEdit'].includes(props.type)) {
    state.form = { id, tier, pid, name }
  }
}
const onSubmit = () => {
  form.value.validate(async (valid) => {
    if (valid) {
      // 修改
      if (['firstEdit', 'secondEdit'].includes(props.type)) onEdit()

      // 新增
      if (['firstAdd', 'secondAdd'].includes(props.type)) onAdd()
    }
  })
}
const onEdit = async () => {
  const res: any = await api.updateMaterialTree(state.form)
  if (res.code === 200) {
    successMessage('操作成功')
    emit('determine')
  }
}
const onAdd = async () => {
  const res: any = api.addMaterials(state.form)
  if (res.code === 200) {
    successMessage('操作成功')
    emit('determine')
  }
}
const onCancel = () => {
  state.visible = false
  emit('cancel')
}
initForm()
</script>
<style lang="scss" scoped>
:deep(.el-dialog .el-dialog__body) {
  padding-bottom: 0 !important;
}
</style>

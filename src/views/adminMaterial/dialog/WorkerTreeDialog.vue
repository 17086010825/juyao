<!--
 * @Description:  工种人工配置-树 新增&修改
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 15:21:32
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 15:28:01
-->

<template>
  <div>
    <el-dialog v-model="visible" :title="title" :before-close="onCancel" width="400px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="工种名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入" clearable />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { computed, reactive, ref, toRefs } from 'vue'
import { isLoading as submitLoading } from '@/utils/http'
import * as api from '@/api/renovation'
import { successMessage } from '@/utils/message'
const emits = defineEmits(['cancel', 'determine'])
const props = defineProps({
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
const state = reactive({
  visible: true,
  form: {
    id: '',
    pid: '',
    name: '',
    tier: '',
  },
  rules: {
    name: [{ required: true, message: '请输入工种名称', trigger: 'blur' }],
  },
})
const { visible, form, rules } = toRefs(state)
const formRef = ref()
const title = computed(() => (props.type === 'add' ? '新增' : '修改'))
state.form = {
  tier: props.data.tier,
  pid: props.data.pid,
  id: props.data.id || '',
  name: props.data.name || '',
}
function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const fetchFun = this.type === 'add' ? api.addWorkerTree : api.editWorkerTree
      const res: any = await fetchFun(this.form)
      if (res.code === 200) {
        successMessage('操作成功')
        emits('determine')
      }
    }
  })
}
function onCancel() {
  state.visible = false
  emits('cancel')
}
</script>
<style lang="scss" scoped></style>

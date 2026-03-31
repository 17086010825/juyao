<!--
 * @Description: 审核驳回Dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-22 14:13:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-22 17:21:31
-->
<template>
  <div>
    <el-dialog v-model="visible" title="驳回" :before-close="onCancel" width="400px">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="驳回原因"
          prop="remark"
          :rules="[{ required: true, message: '请输入驳回原因', trigger: 'change' }]"
        >
          <el-input v-model="form.remark" type="textarea" rows="4" placeholder clearable />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  type: {
    type: String,
    default: '',
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref(null)

const data = reactive({
  visible: true,

  form: {
    remark: '',
  },
})
const { visible, form } = toRefs(data)
function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      emit('determine', data.form.remark, props.data, props.type)
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
:deep() {
  .el-dialog__body {
    padding-bottom: 14px !important;
  }
}
</style>

<template>
  <div>
    <el-dialog title="选择项目地址" :model-value="$props.data.visible" :before-close="onClose" width="500px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="选择" prop="address" :rules="[{ required: true, message: '请选择', trigger: 'blur' }]">
          <el-select v-model="form.address" class="hz-w100p">
            <el-option v-for="item in userInfo" :key="item.examineId" :label="item.address" :value="item.examineId" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="hz-mr30">
          <el-button @click="onClose">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  userInfo: {
    type: Array,
    default: () => {
      return []
    },
  },
})

const emit = defineEmits(['complete', 'close'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    content: '',
    address: '',
  },
  rules: {
    address: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
  },
})
const { visible, form, rules } = toRefs(data)
function onCreated() {
  if (props.userInfo.length === 1) {
    emit('complete', props.userInfo[0])
  }
}
onCreated()

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      emit(
        'complete',
        props.userInfo.find((e: any) => e.examineId === data.form.address)
      )
    }
  })
}

function onClose() {
  emit('close')
}
</script>
<style lang="scss" scoped></style>

<template>
  <el-dialog v-if="data.visible" v-model="visible" width="500px" :before-close="onClose" title="预付款金额">
    <el-form :model="form" :rules="rules">
      <el-form-item prop="prepayAmount" labe="预付款金额">
        <el-input v-model="form.prepayAmount" v-interage="2" placehoder="请输入">
          <template #append>元</template>
        </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { decorationMainPrepayAddDecorationMainPrepay } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  form: {
    prepayAmount: '',
  } as any,
  rules: {
    prepayAmount: {
      trigger: 'change',
      required: true,
      message: '请输入预付款金额',
    },
  },
})
const { form, rules } = toRefs(data)
const visible = ref()

watchEffect(() => {
  visible.value = props.data.visible
})

function onClose() {
  emit('close', props.data.details)
}

async function onSubmit() {
  if (!data.form.prepayAmount) {
    errorMessage('请输入预付款金额!')
    return
  }
  if (Number(data.form.prepayAmount) > props.data.details.totalAmount) {
    return errorMessage('预付款 金额不能大于总额!')
  }
  const res: any = await decorationMainPrepayAddDecorationMainPrepay({
    ...props.data.details,
    prepayAmount: data.form.prepayAmount,
    residueAmount: props.data.details.totalAmount - data.form.prepayAmount,
  })
  if (res.code === 200) {
    successMessage('保存成功')
    emit('complete')
  }
}
</script>

<style scoped></style>

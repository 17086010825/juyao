<template>
  <el-dialog v-if="data.visible" v-model="visible" width="400px" :before-close="onClose" title="审核">
    <div class="hz-mb10">请选择银行</div>
    <el-select v-model="cardCode" class="hz-w100p" clearable filterable placeholder="">
      <el-option v-for="(item, index) in bankEnum" :key="index" :label="item.bankInfo" :value="item.cardCode" />
    </el-select>
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
// import { getBankListDate } from '@/api/public'
import { decorationMainPrepayTellerPayment } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'
const getBankListDate = () => ({})
const emits = defineEmits(['close', 'complete'])
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const state = reactive({
  cardCode: '',
  bankEnum: [],
})
const { cardCode, bankEnum } = toRefs(state)
function onClose() {
  emits('close')
}
async function getEnum() {
  const res = await getBankListDate()
  if (res.code === 200) {
    state.bankEnum = res.data
  }
}
async function onSubmit() {
  if (!state.cardCode) {
    return errorMessage('请选择银行')
  }
  const res = await decorationMainPrepayTellerPayment({
    id: props.data.details.id,
    cardCode: state.cardCode,
    bankInfo: (state.bankEnum.find((e) => e.cardCode === state.cardCode) || {}).bankInfo,
  })
  if (res.code === 200) {
    successMessage('提交成功')
    emits('complete')
  }
}
getEnum()

const fn = function <T>(value: Partial<T>, type: string) {
  return value
}
const f2 = fn<{ age: string }>
const data = f2({ age: '3' }, 'name')
</script>

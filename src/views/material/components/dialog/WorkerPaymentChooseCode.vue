<template>
  <el-dialog title="选择用工单编号" :model-value="$props.data.visible && delay" :before-close="onClose" width="400px">
    <el-select v-model="value" class="hz-w100p">
      <el-option
        v-for="item in list"
        :key="item.id"
        :label="`${item.code} ${item.workName} ${item.manpowerName}`"
        :value="item.id"
      />
    </el-select>
    <template #footer>
      <div class="plr32">
        <el-button @click="onClose">取消</el-button>
        <el-button type="primary" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { decorationOtherManpowerPaymentSelectWorkuseSingle } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { errorMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    requireD: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  value: '',
  list: [],
  delay: true,
})
const { value, list, delay } = toRefs(data)
function onCreated() {
  data.delay = false
  decorationOtherManpowerPaymentSelectWorkuseSingle({
    type,
    dealId,
    dealCode,
  })
    .then((res) => {
      if (res.code === 200) {
        data.list = res.data
        data.delay = true
      } else {
        data.delay = false
        emit('close')
      }
    })
    .catch(() => {
      data.delay = false
      emit('close')
    })
}
onCreated()

function onClose() {
  emit('close')
}

function onSubmit() {
  if (!data.value) {
    return errorMessage('请选择用工单编号')
  }
  emit('complete', data.value)
}
</script>

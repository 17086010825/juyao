<template>
  <el-dialog
    v-if="$props.data.visible"
    :model-value="$props.data.visible"
    width="500px"
    :before-close="onClose"
    title="提交"
  >
    <div class="hz-mb10">请选择文员</div>
    <el-select v-model="clerk" class="hz-w100p" placeholder="请选择" clearable>
      <el-option v-for="item in list" :key="item.userId" :value="item.userId" :label="item.userName" />
    </el-select>
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button v-loading="loading" type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { decorationOtherReceivingGetClerk, decorationOtherSubMitOther } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  clerk: '',
  list: [],
})
const { clerk, list } = toRefs(data)

function onCreated() {
  getData()
}
onCreated()

function getData() {
  decorationOtherReceivingGetClerk({
    dealCode,
  }).then((res) => {
    if (res.code === 200) {
      data.list = res.data
    }
  })
}

function onClose() {
  emit('close')
}

async function onSubmit() {
  if (!data.clerk) {
    return errorMessage('请选择文员审核人')
  }
  const res = await decorationOtherSubMitOther({
    type,
    dealCode,
    otherCode: props.data.details.code,
    buttonFlag: 0,
  })
  if (res.code === 200) {
    successMessage('提交成功')
    emit('complete')
  }
}
</script>

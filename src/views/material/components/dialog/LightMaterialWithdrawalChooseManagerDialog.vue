<template>
  <el-dialog
    v-if="$props.data.visible"
    :model-value="$props.data.visible"
    width="500px"
    :before-close="onClose"
    title="审核"
  >
    <div class="hz-mb10">请选择审核人</div>
    <el-select v-model="userId" class="hz-w100p" placeholder="请选择" clearable>
      <el-option
        v-for="item in $props.data.details.jobList"
        :key="item.userId"
        :value="item.userId"
        :label="item.userName"
      />
    </el-select>
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import * as R from 'ramda'
import { decorationOtherAuditAuthority } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'
import useMaterialStore from '@/views/material/store'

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

const userId = ref('')

function onClose() {
  emit('close')
}

function onSubmit() {
  if (!userId.value) {
    return errorMessage('请选择审核人！')
  }
  decorationOtherAuditAuthority({
    dealCode,
    type,
    otherCode: props.data.details.code,
    userId: userId.value,
    userName: R.find<any>(R.propEq('userId', userId.value))(props.data.details.jobList).userName,
    buttonState: 1,
  }).then((res) => {
    if (res.code === 200) {
      successMessage('操作成功')
      emit('complete')
    }
  })
}
</script>

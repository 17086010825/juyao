<template>
  <el-dialog
    v-if="$props.data.visible"
    width="500px"
    :model-value="$props.data.visible"
    :before-close="onClose"
    title="提交"
  >
    <div class="hz-mb10">请选择审核人</div>
    <el-select v-model="userId" class="hz-w100p" placeholder="请选择" clearable>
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
import { decorationWorkuseSingleCheckById } from '@/api/renovation'

import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  list: {
    type: Array as PropType<any[]>,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  userId: '',
})
const userId = toRef(data, 'userId')

function onClose() {
  emit('close')
}

async function onSubmit() {
  if (!data.userId) {
    return errorMessage('请选择审核人')
  }
  try {
    const res: any = await decorationWorkuseSingleCheckById({
      id: props.data.details.id,
      auditType: 1,
      checkId: data.userId,
      checkName: (props.list.find((e: any) => e.userId === data.userId) || {}).userName,
    })
    if (res.code === 200) {
      successMessage('操作成功')
      emit('complete')
    }
  } catch {}
}
</script>

<style scoped lang="scss"></style>

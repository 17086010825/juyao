<template>
  <el-dialog v-if="data.visible" v-model="visible" width="500px" :before-close="onClose" title="审核">
    <div class="hz-mb10">请选择主材文员</div>
    <el-select v-model="clerkCheckId" class="hz-w100p" placeholder="请选择" clearable>
      <el-option
        v-for="item in clerkList"
        :key="item.clerkCheckId"
        :value="item.clerkCheckId"
        :label="item.clerkCheckName"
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

<script setup lang="ts">
import { mainCarryClerkList, mainReceivingAudit } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import '@/views/material/styles/billCard.scss'
import { errorMessage, successMessage } from '@/utils/message'
const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'commit'])

const data = reactive({
  clerkCheckId: '',
  clerkList: [],
})

const { clerkCheckId, clerkList } = toRefs(data)

const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})
async function onCreated() {
  // 查询主材文员
  const res = await mainCarryClerkList({
    dealId,
    dealCode,
  })
  if (res.code === 200) {
    data.clerkList = res.data || []
  }
}
onCreated()

function onClose() {
  emit('close')
}

async function onSubmit() {
  if (!data.clerkCheckId) {
    return errorMessage('请选择审核人')
  }
  const res = await mainReceivingAudit({
    dealCode,
    recCode: props.data.details.data.code,
    status: 1,
    dealType: type,
    checkId: data.clerkCheckId,
  })
  if (res.code === 200) {
    successMessage('操作成功')
    emit('commit')
  }
}
</script>

<template>
  <el-dialog v-if="data.visible" v-model="visible" width="500px" :before-close="onClose" title="审核">
    <div class="hz-mb10">请选择行政经理</div>
    <el-select v-model="userId" class="hz-w100p" placeholder="请选择" clearable>
      <el-option v-for="item in managerEnum" :key="item.userId" :value="item.userId" :label="item.userName" />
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
import { decorationMainPrepayGetMainPrepayJobUser, decorationMainPrepaySubmitByUsername } from '@/api/renovation'
import { successMessage } from '@/utils/message'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const emit = defineEmits(['close', 'complete'])
const data = reactive({
  userId: '',
  managerEnum: [],
})
const visible = ref()
const { userId, managerEnum } = toRefs(data)

watchEffect(() => {
  visible.value = props.data.visible
})

function onCreated() {
  getEnum()
}
onCreated()

async function getEnum() {
  const res: any = await decorationMainPrepayGetMainPrepayJobUser()
  if (res.code === 200) {
    data.managerEnum = res.data
  }
}

function onClose() {
  emit('close')
}

async function onSubmit() {
  if (!data.userId) {
    return this.$message.error('请选择审核人')
  }
  const res: any = await decorationMainPrepaySubmitByUsername({
    userId: data.userId,
    name: (data.managerEnum.find((e) => e.userId === data.userId) || {}).userName,
    id: props.data.details.id,
  })
  if (res.code === 200) {
    successMessage('提交成功')
    emit('complete')
  }
}
</script>

<style scoped></style>

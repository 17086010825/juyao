<template>
  <div>
    <el-dialog :visible="data.visible" width="400px" :before-close="onClose" title="提交">
      <div class="hz-mb12">选择行政经理:</div>
      <el-select v-model="value" class="hz-w100p">
        <el-option
          v-for="item in data.details.administrationList"
          :key="item.id"
          :value="item.userId"
          :label="item.userName"
        />
      </el-select>
      <template #footer>
        <div style="padding-right: 30px">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { decorationProjectConfigurationSubmitById } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['dialogChange', 'commit'])
const value = ref('')
function onClose() {
  emits('dialogChange')
}
async function onCommit() {
  if (!value.value) {
    return errorMessage('请选择审核人')
  }
  const data = {
    auditId: value.value,
    auditName: (props.data.details.administrationList.find((e) => e.userId === value.value) || {}).userName,
    id: this.data.details.id,
  }
  const res = await decorationProjectConfigurationSubmitById(data)
  if (res.code === 200) {
    emits('dialogChange')
    emits('commit', data)
    successMessage('提交成功')
  }
}
</script>

<style scoped></style>

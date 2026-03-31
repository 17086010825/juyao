<template>
  <el-dialog v-if="data.visible" v-model="visible" width="500px" :before-close="onClose" title="审核">
    <div class="hz-mb10">请选择行政经理</div>
    <el-select v-model="managerCheckId" class="hz-w100p" placeholder="请选择" clearable>
      <el-option
        v-for="item in data.details.managerList"
        :key="item.managerCheckId"
        :value="item.managerCheckId"
        :label="item.managerCheckName"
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
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const visible = ref()
watch(
  () => props.data.visible,
  () => {
    visible.value = props.data.visible
  }
)

const emits = defineEmits(['close', 'commit'])
const managerCheckId = ref('')
function onClose() {
  emits('close')
}
function onSubmit() {
  emits('commit', {
    ...props.data.finalDetails.currentRow,
    managerCheckId: managerCheckId.value,
    flag: props.data.details.flag,
  })
}
</script>

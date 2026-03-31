<template>
  <el-dialog v-if="data.visible" v-model="visible" width="500px" :before-close="onClose" title="提交">
    <div class="hz-mb10">请选择文员</div>
    <el-select v-model="clerk" class="hz-w100p" placeholder="请选择" clearable>
      <el-option
        v-for="item in data.details.clerkList"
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
const clerk = ref('')
function onClose() {
  emits('close')
}
function onSubmit() {
  emits('commit', clerk.value)
}
</script>

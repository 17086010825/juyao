<script setup lang="ts">
const props = defineProps({
  row: {
    type: Object as PropType<{
      valueEnum: { code: string; label: string }[]
      modelValue: string
      title: string
    }>,
    required: true,
  },
})
const emits = defineEmits(['close', 'complete'])
const value = ref(props.row.modelValue)
function onClose() {
  emits('close')
}
function onComplete() {
  emits('complete', value.value)
}
</script>

<template>
  <el-dialog
    width="300px"
    :title="props.row.title"
    :before-close="onClose"
    :model-value="true"
  >
    <el-form>
      <el-form-item :label="props.row.title">
        <el-select v-model="value" placeholder="请选择">
          <el-option
            v-for="item in props.row.valueEnum"
            :key="item.code"
            :value="item.code"
            :label="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <footer class="flex justify-end gap-10px mt-20px mr-20px">
      <el-button type="" @click="onClose">取 消</el-button>
      <el-button type="primary" @click="onComplete">确 定</el-button>
    </footer>
  </el-dialog>
</template>

<style lang="scss" scoped></style>

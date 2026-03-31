<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 14:44:01
 * @Description: file content
-->
<script setup lang="ts">
defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  row: {
    type: Object as PropType<any>,
    required: false,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close'])
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="详情"
    destroy-on-close
    @close="emits('close')"
  >
    <el-table :data="row.data">
      <el-table-column prop="a" label="付款状态" />
      <el-table-column label="被介绍人编码" />
      <el-table-column label="部门" />
      <el-table-column label="被介绍人" />
      <el-table-column label="分摊工资(元)" />
    </el-table>
  </el-dialog>
</template>

<style scoped></style>

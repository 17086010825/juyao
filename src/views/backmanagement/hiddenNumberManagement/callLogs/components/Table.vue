<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-01 16:08:10
 * @Description: 表格组件
-->
<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
  columnList: {
    type: Array as PropType<TableColumnsType[]>,
    required: true,
  },
})
const emits = defineEmits(['handleDelete', 'handleBind', 'handleCancelBind'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column
      v-for="item in columnList.filter((v) => v.flagShow === 1)"
      :key="item.fieldName"
      :prop="item.fieldName"
      :label="item.fieldValue"
      :min-width="item.width || 100"
    >
      <template #default="{ row }">
        <template v-if="item.fieldName === 'recordLocalUrl'">
          <audio class="audio" controls :src="row[item.fieldName]" autoplay />
        </template>
        <template v-else>{{ row[item.fieldName] || '-' }}</template>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>

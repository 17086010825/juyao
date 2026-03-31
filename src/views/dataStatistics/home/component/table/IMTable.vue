<!--
 * @Description: IM转化
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-03 15:07:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 16:34:31
-->
<script setup lang="ts">
const props = defineProps({
  info: {
    type: Object,
    default: {},
  },
})
const columnList = [
  { id: 1, name: '姓名', minWidth: '100', prop: 'name' },
  { id: 3, name: '一分钟响应率', minWidth: '100', prop: 'name' },
  { id: 4, name: '7日转录入率', minWidth: '100', prop: 'name' },
  { id: 5, name: '7日转带看率', minWidth: '100', prop: 'name' },
  { id: 6, name: '转成交率', minWidth: '100', prop: 'name' },
]
const tableData = ref([])

watchEffect(() => {
  tableData.value = props.info.tableData
  tableData.value.push({ name: '均值' })
})
const tableAddClass = ({ row, rowIndex }) => {
  if (rowIndex === tableData.value.length - 1) {
    return 'tr-blue'
  }
  return ''
}
</script>

<template>
  <div class="broker">
    <div class="title">IM转化</div>
    <TableBox :show-setting="false" :has-footer="false">
      <el-table
        ref="tableRef"
        :data="tableData"
        :row-class-name="tableAddClass"
      >
        <el-table-column
          v-for="item in columnList"
          :key="item.id"
          :prop="item.prop"
          :label="item.name"
          :min-width="item.minWidth"
        >
        </el-table-column>
      </el-table>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped>
@import url('@/views/dataStatistics/home/component/style.scss');
</style>

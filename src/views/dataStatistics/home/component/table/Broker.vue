<!--
 * @Description: 经纪人转化
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-03 15:07:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 16:34:13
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
  { id: 2, name: '入职日期', minWidth: '180', prop: 'name' },
  { id: 3, name: '新增房源量', minWidth: '100', prop: 'name' },
  { id: 4, name: '新增客源量', minWidth: '100', prop: 'name' },
  { id: 5, name: '新房带看', minWidth: '100', prop: 'name' },
  { id: 6, name: '二手带看', minWidth: '100', prop: 'name' },
  { id: 7, name: '签约量', minWidth: '100', prop: 'name' },
  { id: 8, name: '业绩(元)', minWidth: '100', prop: 'name' },
  { id: 9, name: '上月业绩(元)', minWidth: '120', prop: 'name' },
  { id: 10, name: '环比', minWidth: '100', prop: 'name' },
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
    <div class="title">经纪人转化</div>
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

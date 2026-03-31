<!--
 * @Description: 经纪人工作量WI分
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-03 15:07:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 16:30:07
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
  { id: 3, name: '新增房源', minWidth: '100', prop: 'name' },
  { id: 4, name: '新增客源', minWidth: '100', prop: 'name' },
  { id: 5, name: '图片', minWidth: '100', prop: 'name' },
  { id: 6, name: '钥匙', minWidth: '100', prop: 'name' },
  { id: 7, name: '封盘', minWidth: '100', prop: 'name' },
  { id: 8, name: '议价', minWidth: '100', prop: 'name' },
  { id: 9, name: 'VR', minWidth: '120', prop: 'name' },
  { id: 10, name: '带看', minWidth: '100', prop: 'name' },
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
    <div class="title">经纪人工作量WI分</div>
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
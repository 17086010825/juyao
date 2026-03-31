<!--
 * @Description: 日志
 * @Date: 2023-01-18 13:09:11
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-18 13:13:41
 * @FilePath: \juyao-platform\src\views\house\second\detail\components\journal.vue
-->
<script lang="ts" setup>
const state = reactive({
  loading: false,
  total: 0,
  current: 1,
  tableData: [],
})
// 分页
const handleCurrentChange = (current) => {
  console.log('🚀 ~ file: journal.vue:16 ~ handleCurrentChange ~ current', current)
}
const sizeChange = (sze) => {
  console.log('🚀 ~ file: journal.vue:19 ~ sizeChange ~ sze', sze)
}
</script>
<template>
  <TableBox
    :loading="state.loading"
    :show-setting="false"
    :total="state.total"
    :current="state.current"
    @currentChange="handleCurrentChange"
    @sizeChange="sizeChange"
  >
    <template #default="{ maxHeight }">
      <el-table :style="{ height: maxHeight + 'px' }" border :data="state.tableData">
        <el-table-column prop="depName" min-width="130" show-overflow-tooltip="" label="时间" />
        <el-table-column prop="houseAddress" min-width="180" show-overflow-tooltip="" label="操作人" />
        <el-table-column prop="houseAddress" min-width="180" show-overflow-tooltip="" label="日志类型" />
        <el-table-column prop="houseAddress" min-width="180" show-overflow-tooltip="" label="操作模块" />
        <el-table-column prop="houseAddress" min-width="180" show-overflow-tooltip="" label="操作内容" />
      </el-table>
    </template>
  </TableBox>
</template>

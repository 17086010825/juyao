<!--
 * @Description: 个人中心-经纪人分Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 10:51:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 13:51:15
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import useTabInfo from '@/views/backmanagement/personalCenter/hook/useTabInfo'

const { jumpQuery } = useJump()
const { init, tabState, setMaxHeight, handleCurrentChange, handleSizeChange } =
  useTabInfo()

onMounted(() => {
  init('TabScore')
})
</script>

<template>
  <TableBox
    show-toolbar
    :show-setting="false"
    :total="tabState.total"
    :current="tabState.search.current"
    :size="tabState.search.size"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #toolbarRight>
      <el-button
        type="primary"
        plain
        round
        size="small"
        @click="jumpQuery('scoreHistory', {})"
        >查看历史</el-button
      >
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="tabState.tableData"
      :max-height="tabState.maxHeight"
    >
      <el-table-column label="序号" prop="AAAAA" min-width="100" />
      <el-table-column label="类型" prop="AAAAA" min-width="100" />
      <el-table-column label="明细" prop="AAAAA" min-width="120" />
      <el-table-column label="时间" prop="AAAAA" min-width="160" />
      <el-table-column label="积分数量" prop="AAAAA" min-width="100" />
    </el-table>
  </TableBox>
</template>

<style scoped></style>

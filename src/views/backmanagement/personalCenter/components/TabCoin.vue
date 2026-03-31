<!--
 * @Description: 个人中心-商机币Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 10:51:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 15:06:58
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import useTabInfo from '@/views/backmanagement/personalCenter/hook/useTabInfo'

const { jumpQuery } = useJump()
const { init, tabState, setMaxHeight, handleCurrentChange, handleSizeChange } =
  useTabInfo()

onMounted(() => {
  init('TabCoin')
})

const handleTip = () => {
  alert('暂未开放!')
}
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
    <!-- TODO:跳转到我的钱包 -->
    <template #toolbarRight>
      <el-button type="primary" plain round size="small" @click="handleTip"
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
      <el-table-column label="交易来源" prop="AAAAA" min-width="100" />
      <el-table-column label="收支方向" prop="AAAAA" min-width="120" />
      <el-table-column label="交易商机币" prop="AAAAA" min-width="160" />
      <el-table-column label="交易时间" prop="AAAAA" min-width="100" />
    </el-table>
  </TableBox>
</template>

<style scoped></style>

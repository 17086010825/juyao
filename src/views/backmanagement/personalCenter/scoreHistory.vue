<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import useScoreHistory from '@/views/backmanagement/personalCenter/hook/useScoreHistory'
import ScoreCycleDialog from '@/views/backmanagement/personalCenter/dialog/ScoreCycleDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const { init, listState, setMaxHeight, handleCurrentChange, handleSizeChange } =
  useScoreHistory()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    show-toolbar
    :show-setting="false"
    :total="listState.total"
    :current="listState.search.current"
    :size="listState.search.size"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="listState.tableData"
      :max-height="listState.maxHeight"
    >
      <el-table-column label="序号" prop="AAAAA" min-width="100" />
      <el-table-column label="周期" prop="AAAAA" min-width="100" />
      <el-table-column label="所属部门" prop="AAAAA" min-width="120" />
      <el-table-column label="所属战区" prop="AAAAA" min-width="160" />
      <el-table-column label="积分" prop="AAAAA" min-width="100" />
      <el-table-column
        label="操作"
        min-width="150"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            link
            type="primary"
            @click="openDialog('ScoreCycleDialog', row)"
            >查看详情</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 经纪人分明细 -->
    <ScoreCycleDialog
      v-if="dialog[`ScoreCycleDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('ScoreCycleDialog')"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>

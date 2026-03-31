<!--
 * @Description: 经纪人积分明细
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 14:07:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 14:54:46
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { shortcuts } from '@/utils/utils'
import useScoreCycleDialog from '@/views/backmanagement/personalCenter/hook/useScoreCycleDialog'
import { isLoading as loading } from '@/utils/http'

const {
  init,
  enumMap,
  listState,
  getList,
  setMaxHeight,
  handleCurrentChange,
  handleSizeChange,
  closeDialog,
} = useScoreCycleDialog()
const emits = defineEmits(['close'])
const props = defineProps({
  listId: {
    type: String,
    required: true,
  },
})

const title = '2023.03.01 - 2023.04.01 李思思'

onMounted(() => {
  init()
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      :title="title"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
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
        <template #header>
          <QueryBox :has-more="false" :has-search="false" :has-reset="false">
            <template #show>
              <QueryItem label="类型">
                <el-select
                  v-model="listState.search.AAAAA"
                  placeholder="请选择"
                  filterable
                  class="jy-el-select"
                  @change="getList"
                >
                  <el-option
                    v-for="item in enumMap['RoleEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="明细">
                <el-select
                  v-model="listState.search.BBBBB"
                  placeholder="请选择"
                  filterable
                  class="jy-el-select"
                  @change="getList"
                >
                  <el-option
                    v-for="item in enumMap['RoleEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="审核日期">
                <el-date-picker
                  v-model="listState.search.CCCCC"
                  type="daterange"
                  unlink-panels
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  :shortcuts="shortcuts"
                  size="default"
                  format="YYYY/MM/DD"
                  value-format="YYYY-MM-DD"
                  @change="getList"
                />
              </QueryItem>
            </template>
          </QueryBox>
        </template>
        <el-table
          ref="tableRef"
          border
          row-key="id"
          :data="listState.tableData"
          :max-height="listState.maxHeight"
        >
          <el-table-column label="序号" prop="AAAAA" min-width="100" />
          <el-table-column label="类型" prop="AAAAA" min-width="100" />
          <el-table-column label="明细" prop="AAAAA" min-width="140" />
          <el-table-column label="时间" prop="AAAAA" min-width="160" />
          <el-table-column label="积分数量" prop="AAAAA" min-width="100" />
        </el-table>
      </TableBox>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0;
}
</style>

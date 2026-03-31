<!--
 * @Description: 区域型业绩-家族
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-24 19:24:53
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import DetailDialog from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/dialog/DetailDialog.vue'
import useClan from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/hooks/useClan'
const {
  state,
  page,
  familyList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  sortChange,
  openDialog,
  closeDialog,
  dialog,
  load,
  lookDetail,
  getDateList,
} = useClan()
const { initEnum, enumMap } = useEnum()

initEnum()
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :total="state.total"
      :current="page.current"
      :size="page.size"
      @sizeChange="sizeChange"
      @currentChange="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="统计日期">
              <DateSearch
                @get-date-list="getDateList"
                :list="state.listQuery.dateList"
              />
            </QueryItem>
            <QueryItem label="交易类型">
              <el-select
                v-model="state.listQuery.dealType"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in enumMap['DealTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="家族">
              <el-select
                v-model="state.listQuery.ids"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in familyList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <el-table
          :data="state.tableData"
          :style="{ height: maxHeight + 'px' }"
          row-key="uuid"
          border
          lazy
          :load="load"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
          @sort-change="sortChange"
        >
          <el-table-column label="序号" prop="index" min-width="60" />
          <el-table-column prop="date" label="集群名称" min-width="120" />
          <el-table-column prop="name" label="部门负责人" min-width="100" />
          <el-table-column prop="address" label="所属行政区" min-width="100" />
          <el-table-column label="成交单数" min-width="140" sortable />
          <el-table-column
            prop="address"
            label="实收业绩款(万)"
            sortable
            min-width="120"
          />
          <el-table-column label="操作" min-width="100">
            <template #default="{ row }">
              <el-button link type="primary" @click="lookDetail(row)"
                >查看详情</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <DetailDialog
      v-if="dialog['DetailDialogVisible']"
      :title="dialog.row.title"
      :detailInfo="dialog.row.detailInfo"
      :type="dialog.row.type"
      @on-cancel="closeDialog('DetailDialogVisible')"
    />
  </div>
</template>

<style lang="scss" scoped>
.footer {
  display: flex;
  justify-content: flex-end;
  margin: 10px 0;
  .total {
    margin-right: 10px;
  }
  .quantity {
    color: rgb(154, 154, 154);
    margin-right: 5px;
  }
  .num {
    margin-right: 25px;
  }
}
.state-box {
  display: flex;
  .state-icon {
    width: 20px;
    height: 20px;
  }
  .num {
    color: rgb(136 194 50);
  }
}
</style>

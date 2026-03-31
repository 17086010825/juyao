<!--
 * @Description: 二手房买卖费率-部门
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 10:12:26
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import DetailDialog from '@/views/dataStatistics/infoStatistics/achievement/secondHouse/dialog/DetailDialog.vue'
import useDepartment from '@/views/dataStatistics/infoStatistics/achievement/secondHouse/hooks/useDepartment'
const {
  state,
  page,
  deptList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  openDialog,
  closeDialog,
  dialog,
  sortChange,
  load,
  getDateList,
  getArea,
  lookDetail,
} = useDepartment()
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
            <QueryItem label="部门">
              <el-select
                v-model="state.listQuery.ids"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in deptList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="行政区">
              <District
                @get-area="getArea"
                :model-value="state.listQuery.deptArea"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <el-table
          :data="state.tableData"
          :style="{ height: maxHeight + 'px' }"
          row-key="id"
          border
          lazy
          :load="load"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
          @sort-change="sortChange"
        >
          <el-table-column label="序号" prop="index" min-width="60" />
          <el-table-column prop="name" label="部门名称" min-width="120" />
          <el-table-column
            prop="deptUserName"
            label="部门负责人"
            min-width="100"
          />
          <el-table-column prop="deptArea" label="所属行政区" min-width="100" />
          <el-table-column
            prop="secondDealNumber"
            label="成交单数"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="secondAgentPerformance"
            label="中介类业绩(万)"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="secondAgentPerformanceRate"
            label="中介费占比"
            min-width="140"
            sortable
          >
            <template #default="{ row }">
              {{ row.secondAgentPerformanceRate * 100 + '%' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="secondFinancePerformance"
            label="金融类业绩(万)"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="secondFinancePerformanceRate"
            label="金融费占比"
            min-width="140"
            sortable
          >
            <template #default="{ row }">
              {{ row.secondFinancePerformanceRate * 100 + '%' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="totalPerformance"
            label="总业绩(万)"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="secondAgentRateAvg"
            label="中介费率均值(万)"
            min-width="160"
            sortable
          />
          <el-table-column
            prop="secondFinanceRateAvg"
            label="金融费率均值(万)"
            min-width="160"
            sortable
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
.year {
  display: flex;
  align-items: center;
}
.line {
  margin: 0 5px;
}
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

<!--
 * @Description: 二手房买卖费率-个人
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 15:21:43
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import DetailDialog from '@/views/dataStatistics/infoStatistics/achievement/secondHouse/dialog/DetailDialog.vue'
import usePersonal from '@/views/dataStatistics/infoStatistics/achievement/secondHouse/hooks/usePersonal'
const {
  state,
  page,
  deptList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  sortChange,
  getDateList,
  getArea,
} = usePersonal()
const { openDialog, closeDialog, dialog } = useDialog()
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
            <QueryItem label="姓名">
              <el-input
                v-model="state.listQuery.userName"
                placeholder="请输入姓名(支持模糊搜索)"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <el-table
          :data="state.tableData"
          :style="{ height: maxHeight + 'px' }"
          @sort-change="sortChange"
        >
          <el-table-column label="序号" prop="index" min-width="60" />
          <el-table-column prop="name" label="姓名" min-width="120" />
          <el-table-column prop="jobName" label="职务名称" min-width="120" />
          <el-table-column prop="deptName" label="所属部门" min-width="120" />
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
              <el-button
                link
                type="primary"
                @click="
                  openDialog('DetailDialogVisible', {
                    title: row.name,
                    type: 'personnel',
                    detailInfo: {
                      userId: row.id,
                      dateList: state.listQuery.dateList,
                      dateType: state.listQuery.dateType,
                    },
                  })
                "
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
</style>

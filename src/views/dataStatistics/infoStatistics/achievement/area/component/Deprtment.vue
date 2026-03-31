<!--
 * @Description: 区域型业绩-部门
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-24 15:38:02
-->
<script setup lang="ts">
import Descend from '@/assets/descend.png'
import Up from '@/assets/Up.png'
import useEnum from '@/hook/useEnum'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import DetailDialog from '@/views/dataStatistics/infoStatistics/achievement/area/dialog/DetailDialog.vue'
import useDepartment from '@/views/dataStatistics/infoStatistics/achievement/area/hooks/useDepartment'
const {
  state,
  page,
  deptList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  pushIndex,
  sortChange,
  load,
  getDateList,
  getArea,
  lookDetail,
  closeDialog,
  dialog,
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
            <QueryItem label="日期搜索">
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
      <template #footer>
        <div class="footer">
          <div>
            <span class="total">共计</span>
            <span class="quantity">增客量:</span>
            <span class="num">12033</span>
          </div>
          <div>
            <span class="quantity">新增二手房数量:</span>
            <span class="num">12033</span>
          </div>
          <div>
            <span class="quantity">新增租赁房数量:</span>
            <span class="num">12033</span>
          </div>
        </div>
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
          <el-table-column label="序号" prop="index" min-width="80" />
          <el-table-column prop="name" label="部门名称" min-width="120" />
          <el-table-column
            prop="deptUserName"
            label="部门负责人"
            min-width="100"
          />
          <el-table-column prop="deptArea" label="所属行政区" min-width="100" />
          <el-table-column
            prop="performance"
            label="业绩(万)"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="deptArea"
            label="同比"
            min-width="140"
            sortable
          >
            <template #default="{ row }">
              <div class="state-box">
                <!-- TODO:根据增减显示图表 state-icon-->
                <img :src="Descend" class="state-icon" />
                <img :src="Up" class="state-icon" />
                <span class="num"> {{ row.num }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="环比" min-width="140" sortable>
            <template #default="{ row }">
              <div class="state-box">
                <!-- TODO:根据增减显示图表 state-icon-->
                <img :src="Descend" class="state-icon" />
                <img :src="Up" class="state-icon" />
                <span class="num"> {{ row.num }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="userCount"
            label="人员数量"
            sortable
            min-width="140"
          />
          <el-table-column
            prop="avgUserPerformance"
            label="人均业绩"
            sortable
            min-width="140"
          />
          <el-table-column
            prop="totalPerformanceRate"
            label="占比总业绩"
            sortable
            min-width="140"
          >
            <template #default="{ row }">
              {{ row.totalPerformanceRate * 100 + '%' }}
            </template>
          </el-table-column>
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

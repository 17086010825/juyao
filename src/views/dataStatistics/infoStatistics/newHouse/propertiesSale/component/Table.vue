<!--
 * @Description: 楼盘成交量
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-14 13:13:23
-->
<script setup lang="ts">
import Descend from '@/assets/descend.png'
import Up from '@/assets/Up.png'
import useDialog from '@/hook/useDialog'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import useTable from '@/views/dataStatistics/infoStatistics/newHouse/propertiesSale/hooks/useTable'
const {
  state,
  page,
  familyList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  pushIndex,
  sortChange,
  getIdex,
  rowClassName,
  dealList,
  load,
  getDateList,
  getArea 
} = useTable()
const { openDialog, closeDialog, dialog } = useDialog()

pushIndex()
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
            <QueryItem label="楼盘名称">
              <el-input v-model="state.listQuery.name" placeholder="请输入"
            /></QueryItem>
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
          <el-table-column prop="date" label="楼盘名称" min-width="120" />
          <el-table-column prop="name" label="所属行政区" min-width="100" />
          <el-table-column label="成交单数" min-width="140" sortable />
          <el-table-column label="公司业绩总额(万)" min-width="140" sortable />
          <el-table-column label="公司业绩同比" min-width="140" sortable>
            <template #default="{ row }">
              <div class="state-box">
                <!-- TODO:根据增减显示图表 state-icon-->
                <img :src="Descend" class="state-icon" />
                <img :src="Up" class="state-icon" />
                <span class="num"> {{ row.num }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="公司业绩环比" min-width="140" sortable>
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
            prop="address"
            label="门店业绩总额"
            sortable
            min-width="120"
          />
          <el-table-column
            prop="address"
            label="门店业绩同比"
            sortable
            min-width="140"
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
          <el-table-column
            prop="address"
            label="门店业绩环比"
            sortable
            min-width="210"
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
          <el-table-column
            prop="address"
            label="公司返佣金额"
            sortable
            min-width="160"
          />
          <el-table-column
            prop="address"
            label="公司总税款"
            sortable
            min-width="160"
          />
          <el-table-column
            prop="address"
            label="门店总税款"
            sortable
            min-width="160"
          />
        </el-table>
      </template>
    </TableBox>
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

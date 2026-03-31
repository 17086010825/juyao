<!--
 * @Description: 新房成交转化率-部门
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-21 11:02:05
-->
<script setup lang="ts">
import Descend from '@/assets/descend.png'
import Up from '@/assets/Up.png'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import useDepartment from '@/views/dataStatistics/personneStatistics/files/hooks/useDepartment'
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
} = useDepartment()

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
            <QueryItem label="部门">
              <el-select
                v-model="state.listQuery.deptIdList"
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
          row-key="uuid"
          border
          lazy
          :load="load"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
          @sort-change="sortChange"
        >
          <el-table-column label="序号" prop="index" min-width="60" />
          <el-table-column prop="deptName" label="部门名称" min-width="120" />
          <el-table-column
            prop="deptUserName"
            label="部门负责人"
            min-width="100"
          />
          <el-table-column
            prop="deptAreaName"
            label="所属行政区"
            min-width="100"
          />

          <el-table-column
            prop="deptUserName"
            label="当前在职人数"
            min-width="200"
            sortable
          />
          <el-table-column
            prop="deptUserName"
            label="入职量"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="deptUserName"
            label="入职量同比"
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
          <el-table-column
            prop="deptUserName"
            label="入职量环比"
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
          <el-table-column
            prop="dimissionCount"
            label="离职量"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="deptUserName"
            label="离职量同比"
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
          <el-table-column
            prop="deptUserName"
            label="离职量环比"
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
          <el-table-column
            prop="dimissionCount1"
            label="1-7天离职人数"
            min-width="180"
            sortable
          />
          <el-table-column
            prop="dimissionCount2"
            label="8-15天离职人数"
            min-width="180"
            sortable
          />
          <el-table-column
            prop="dimissionCount3"
            label="16-30天离职人数"
            min-width="180"
            sortable
          />
          <el-table-column
            prop="dimissionCount4"
            label="31-60天离职人数"
            min-width="180"
            sortable
          />
          <el-table-column
            prop="dimissionCount5"
            label="60天以上离职人数"
            min-width="180"
            sortable
          />
        </el-table>
      </template>
    </TableBox>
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

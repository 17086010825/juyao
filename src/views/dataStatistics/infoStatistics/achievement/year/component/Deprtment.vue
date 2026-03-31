<!--
 * @Description:年业绩-部门
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-24 18:21:16
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import useDepartment from '@/views/dataStatistics/infoStatistics/achievement/year/hooks/useDepartment'
const {
  state,
  page,
  deptList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  sortChange,
  load,
  getDateList,
  getArea,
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
          <el-table-column prop="name" label="部门名称" min-width="120" />
          <el-table-column
            prop="deptUserName"
            label="部门负责人"
            min-width="100"
          />
          <el-table-column prop="deptArea" label="所属行政区" min-width="100" />
          <el-table-column
            prop="total"
            label="总业绩(万)"
            min-width="140"
            sortable
          />
          <el-table-column prop="jan" label="1月业绩(万)" min-width="100" />
          <el-table-column prop="feb" label="2月业绩(万)" min-width="100" />
          <el-table-column prop="mar" label="3月业绩(万)" min-width="100" />
          <el-table-column prop="apr" label="4月业绩(万)" min-width="100" />
          <el-table-column prop="may" label="5月业绩(万)" min-width="100" />
          <el-table-column prop="jun" label="6月业绩(万)" min-width="100" />
          <el-table-column prop="jul" label="7月业绩(万)" min-width="100" />
          <el-table-column prop="aug" label="8月业绩(万)" min-width="100" />
          <el-table-column prop="sep" label="9月业绩(万)" min-width="100" />
          <el-table-column prop="oct" label="10月业绩(万)" min-width="120" />
          <el-table-column prop="nov" label="11月业绩(万)" min-width="120" />
          <el-table-column prop="dec" label="12月业绩(万)" min-width="120" />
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

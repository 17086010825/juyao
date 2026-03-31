<!--
 * @Description: 招聘渠道分析
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 08:56:50
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import useTable from '@/views/dataStatistics/personneStatistics/post/hooks/useTable'
const { state, onSearch, onReset, sortChange, jobList, getJobList, getList } =
  useTable()
const { initEnum, enumMap } = useEnum()

initEnum()
getJobList()
getList()
</script>

<template>
  <div>
    <TableBox :show-setting="false" :pagination="false">
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="状态">
              <el-select
                v-model="state.listQuery.userTenureStatus"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['StatisticUserTenureEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="岗位">
              <el-select
                v-model="state.listQuery.jobIdList"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in jobList"
                  :key="item.id"
                  :label="item.jobName"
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
          @sort-change="sortChange"
        >
          <el-table-column label="序号" type="index" min-width="60" />
          <el-table-column prop="jobName" label="岗位名称" min-width="120" />
          <el-table-column
            label="初中"
            min-width="140"
            prop="juniorHighSchool"
            sortable
          />
          <el-table-column
            prop="specialSchool"
            label="中专"
            sortable
            min-width="120"
          />
          <el-table-column
            prop="seniorHighSchool"
            label="高中"
            sortable
            min-width="120"
          />
          <el-table-column
            prop="juniorCollege"
            label="大专"
            sortable
            min-width="160"
          />
          <el-table-column
            prop="undergraduate"
            label="本科"
            sortable
            min-width="160"
          />
          <el-table-column
            prop="masterDegree"
            label="硕士研究生"
            sortable
            min-width="160"
          />
          <el-table-column
            prop="doctorOrAbove"
            label="博士以上"
            sortable
            min-width="160"
          />
          <el-table-column prop="other" label="其他" sortable min-width="160" />
          <el-table-column
            prop="address"
            label="合计"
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

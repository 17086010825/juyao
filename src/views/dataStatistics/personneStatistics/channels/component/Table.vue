<!--
 * @Description: 岗位及其学历
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 09:28:00
-->
<script setup lang="ts">
import Descend from '@/assets/descend.png'
import Up from '@/assets/Up.png'
import useDialog from '@/hook/useDialog'
import useEnum from '@/hook/useEnum'
import useWarZone from '@/views/dataStatistics/infoStatistics/transactionOrder/hooks/useWarZone'
import useTable from '@/views/dataStatistics/personneStatistics/channels/hooks/useTable'
const {
  state,
  page,
  onSearch,
  onReset,
  pushIndex,
  sortChange,
  rowClassName,
  column,
} = useTable()
const { openDialog, closeDialog, dialog } = useDialog()
const { disabledDate } = useWarZone()
const { initEnum, enumMap } = useEnum()

pushIndex()
initEnum()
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
            <QueryItem label="日期搜索">
              <div class="date-box">
                <el-select
                  style="width: 100px"
                  v-model="state.listQuery.dateType"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in enumMap['StatisticDateTypeEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </div>
              <el-date-picker
                v-if="state.listQuery.dateType === 0"
                v-model="state.listQuery.dayList"
                type="daterange"
                value-format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :disabled-date="disabledDate"
              />
              <el-date-picker
                v-if="state.listQuery.dateType === 1"
                v-model="state.listQuery.monthList"
                type="monthrange"
                value-format="YYYY-MM"
                range-separator="至"
                start-placeholder="开始月份"
                end-placeholder="结束月份"
                :disabled-date="disabledDate"
              />
              <el-date-picker
                v-if="state.listQuery.dateType === 2"
                style="width: 100px"
                v-model="state.listQuery.year"
                type="year"
                value-format="YYYY"
                placeholder="开始年份"
                :disabled-date="disabledDate"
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
          <el-table-column
            v-for="item in column"
            :label="item.name"
            :prop="item.id"
            min-width="140"
            :sortable="item.id !== 'rowNum' && item.id !== 'jobId'"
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
.date-box {
  display: flex;
}
</style>

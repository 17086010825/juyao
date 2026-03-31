<!--
 * @Description: 房/客源统计-战区
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 13:49:19
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import DetailDialog from '@/views/dataStatistics/tenantSource/IntranetUp/dialog/DetailDialog.vue'
import useWarZone from '@/views/dataStatistics/tenantSource/IntranetUp/hooks/useWarZone'
const {
  state,
  page,
  warZoneList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  openDialog,
  closeDialog,
  dialog,
  lookDetail,
  sortChange,
  getDateList,

  load,
} = useWarZone()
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
            <QueryItem label="大区">
              <el-select
                v-model="state.listQuery.idList"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in warZoneList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #footer>
        <div class="footer">
          <div>
            <span class="total">共计</span>
            <span class="quantity">增客量:</span>
            <span class="num">{{ state.totalGuestCount }}</span>
          </div>
          <div>
            <span class="quantity">新增二手房数量:</span>
            <span class="num">{{ state.totalSecondCount }}</span>
          </div>
          <div>
            <span class="quantity">新增租赁房数量:</span>
            <span class="num">{{ state.totalLeaseCount }}</span>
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
          <el-table-column label="序号" prop="index" min-width="60" />
          <el-table-column prop="name" label="部门名称" min-width="120" />
          <el-table-column
            prop="deptUserName"
            label="部门负责人"
            min-width="100"
          />
          <el-table-column prop="deptArea" label="所属行政区" min-width="100" />
          <el-table-column
            prop="guestAddCount"
            label="增客数量"
            sortable
            min-width="120"
          />
          <el-table-column
            prop="secondAddCount"
            label="新增二手房数量"
            sortable
            min-width="140"
          />
          <el-table-column
            prop="leaseAddCount"
            label="新增租赁房数量"
            sortable
            min-width="140"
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
</style>

<!--
 * @Description: 新房成交转化率-部门
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-14 13:49:15
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import DetailDialog from '@/views/dataStatistics/infoStatistics/transactionOrder/dialog/DetailDialog.vue'
import useWarZone from '@/views/dataStatistics/infoStatistics/geoponics/hooks/useWarZone'
import useDepartment from '@/views/dataStatistics/infoStatistics/geoponics/hooks/useDepartment'
const {
  state,
  page,
  deptList,
  dealList,
  sizeChange,
  handleCurrentChange,
  onSearch,
  onReset,
  pushIndex,
  sortChange,
  getIdex,
  rowClassName,
  load,
} = useDepartment()
const { openDialog, closeDialog, dialog } = useDialog()
const { disabledDate } = useWarZone()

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
              <el-date-picker
                v-model="state.listQuery.date"
                type="daterange"
                value-format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :disabled-date="disabledDate"
              />
            </QueryItem>
            <QueryItem label="统计月份">
              <el-date-picker
                v-model="state.listQuery.month"
                type="monthrange"
                value-format="YYYY-MM"
                range-separator="至"
                start-placeholder="开始月份"
                end-placeholder="结束月份"
                :disabled-date="disabledDate"
              />
            </QueryItem>
            <QueryItem label="统计年份">
              <div class="year">
                <el-date-picker
                  style="width: 100px"
                  v-model="state.listQuery.yearStart"
                  type="year"
                  placeholder="开始年份"
                  :disabled-date="disabledDate"
                />
                <span class="line">-</span>
                <el-date-picker
                  style="width: 100px"
                  v-model="state.listQuery.yearEnd"
                  type="year"
                  placeholder="结束年份"
                  :disabled-date="disabledDate"
                />
              </div>
            </QueryItem>
            <QueryItem label="交易类型">
              <el-select
                v-model="state.listQuery.deal"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in dealList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="部门">
              <el-select
                v-model="state.listQuery.dept"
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
              <el-select
                v-model="state.listQuery.district"
                placeholder="请选择"
                multiple
              >
                <el-option
                  v-for="item in districtList"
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
          row-key="id"
          border
          lazy
          :load="load"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
          @sort-change="sortChange"
        >
          <el-table-column label="序号" prop="index" min-width="60" />
          <el-table-column prop="date" label="部门名称" min-width="120" />
          <el-table-column prop="name" label="部门负责人" min-width="100" />
          <el-table-column prop="address" label="所属行政区" min-width="100" />
         <el-table-column label="中介费分成比例和" min-width="200" sortable />
          <el-table-column label="中介费业绩" min-width="140" sortable />
          <el-table-column label="操作" min-width="100">
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="
                  openDialog('DetailDialogVisible', {
                    name: row.name,
                    id: row.id,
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
      :title="dialog.row.name"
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

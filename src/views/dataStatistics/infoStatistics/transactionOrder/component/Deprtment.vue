<!--
 * @Description: 成交单数统计-部门
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 15:50:35
-->
<script setup lang="ts">
import Descend from '@/assets/descend.png'
import Up from '@/assets/Up.png'
import useDialog from '@/hook/useDialog'
import DetailDialog from '@/views/dataStatistics/infoStatistics/transactionOrder/dialog/DetailDialog.vue'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import useDepartment from '@/views/dataStatistics/infoStatistics/transactionOrder/hooks/useDepartment'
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
  getDateList,
  getArea 
} = useDepartment()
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
          <el-table-column label="成交单数" min-width="140" sortable />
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
          <el-table-column label="同比" min-width="140" sortable>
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
            label="成交单数（<70㎡）"
            sortable
            min-width="160"
          />
          <el-table-column
            prop="address"
            label="成交单数（70㎡~100㎡）"
            sortable
            min-width="210"
          />
          <el-table-column
            prop="address"
            label="成交单数（70㎡~100㎡）"
            sortable
            min-width="210"
          />
          <el-table-column
            prop="address"
            label="封盘房源成交量"
            sortable
            min-width="170"
          />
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

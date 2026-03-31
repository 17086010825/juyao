<!--
 * @Description: 区域型业绩-个人
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 09:04:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 10:17:02
-->
<script setup lang="ts">
import Descend from '@/assets/descend.png'
import Up from '@/assets/Up.png'
import DateSearch from '@/views/dataStatistics/components/DateSearch.vue'
import District from '@/views/dataStatistics/components/District.vue'
import DetailDialog from '@/views/dataStatistics/infoStatistics/achievement/area/dialog/DetailDialog.vue'
import usePersonal from '@/views/dataStatistics/infoStatistics/achievement/area/hooks/usePersonal'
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
  getDateList,
  getArea,
  openDialog,
  closeDialog,
  dialog,
} = usePersonal()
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
          <el-table-column prop="jobName" label="职务名称" min-width="100" />
          <el-table-column prop="deptName" label="所属部门" min-width="100" />
          <el-table-column
            prop="deptUserName"
            label="部门负责人"
            min-width="120"
          />
          <el-table-column prop="deptArea" label="所属行政区" min-width="140" />
          <el-table-column
            prop="performance"
            label="业绩(万)"
            min-width="140"
            sortable
          />
          <el-table-column
            prop="deptArea"
            label="业绩同比"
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
            prop="deptArea"
            label="业绩环比"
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
            prop="totalPerformanceRate"
            label="占比总业绩"
            sortable
            min-width="120"
          >
            <template #default="{ row }">
              {{ row.totalPerformanceRate * 100 + '%' }}
            </template>
          </el-table-column>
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

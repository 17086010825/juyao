<!--
 * @Description: 楼盘字典纠错
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-02-17 14:13:05
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-10 10:52:25
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import { useErrorStore } from '@/views/house/errorCorrection/store/useErrorStore'
// import AddDialog from '@/views/house/errorCorrection/components/AddDialog.vue'
import DetailDialog from '@/views/house/errorCorrection/components/DetailDialog.vue'
import CheckBuildingErrorDialog from '@/views/house/errorCorrection/dialog/CheckBuildingErrorDialog.vue'
import useDialog from '@/hook/useDialog'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  errorState,
  page,
  searchParams,
  handleCurrentChange,
  deleteClick,
  sizeChange,
  onSearch,
  onReset,
  getList,
  detailClick,
  rejectClick,
  // onAddEdit,
  dialogState,
} = useErrorStore()

const handleSubmitCheckBuildingDialog = () => {
  closeDialog('CheckBuildingErrorDialog')
  getList()
}

getList()
</script>
<template>
  <div>
    <TableBox :show-setting="false" :loading="errorState.loading" :total="errorState.total" :current="page.current"
      :size="page.size" @currentChange="handleCurrentChange" @size-change="sizeChange">
      <template #header>
        <QueryBox :has-more="false" :has-add="true" @search="onSearch" @reset="onReset"
          addPermName="houseErrorCorrection:save" @add="openDialog('CheckBuildingErrorDialog', { type: 'add' })">
          <template #show>
            <QueryItem label="小区名称">
              <el-input v-model="searchParams.nameVillage" placeholder="请输入小区名称" />
            </QueryItem>
            <QueryItem label="座栋名称">
              <div class="search-tung">
                <el-input v-model="searchParams.tungName" placeholder="座栋">
                  <template #append> 栋 </template>
                </el-input>
                <el-input v-model="searchParams.unitName" placeholder="单元">
                  <template #append>单元 </template>
                </el-input>
                <el-input v-model="searchParams.houseName" placeholder="房间号">
                  <template #append>号 </template>
                </el-input>
              </div>
            </QueryItem>
            <QueryItem label="详细说明">
              <el-input v-model="searchParams.details" placeholder="请输入详细说明" />
            </QueryItem>
            <QueryItem label="纠错时间">
              <el-date-picker v-model="searchParams.correctionTimeList" type="daterange" range-separator="至"
                start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="errorState.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column fixed label="小区名称" prop="nameVillage" min-width="120" />
          <el-table-column label="座栋名称" min-width="140">
            <template #default="{ row }">{{ row.fullName || '-' }}</template>
          </el-table-column>
          <el-table-column label="详情说明" min-width="150" show-overflow-tooltip>
            <template #default="{ row }">{{ row.details || '-' }}</template>
          </el-table-column>
          <el-table-column prop="correctionTime" label="纠错时间" min-width="160" />
          <el-table-column label="图片" prop="portAmount" align="right" min-width="100">
            <template #default="{ row }">
              <span v-if="row.imageUrls?.length">有</span>
            <span v-else>无</span>
          </template>
        </el-table-column>
        <el-table-column label="审核人" prop="auditUserName" min-width="120" />
        <el-table-column label="审核时间" prop="auditTime" min-width="170" />
          <el-table-column min-width="100" label="审核状态">
            <template #default="{ row }">
              <DotStatus :options="{
                1: 'wait',
                2: 'complete',
                3: 'fail',
                4: 'complete',
              }" :status="row.auditState">
                {{ row.auditStateName }}
              </DotStatus>
            </template>
          </el-table-column>

          <el-table-column label="驳回原因" prop="rejectReason" min-width="150" show-overflow-tooltip>
            <template #default="{ row }">{{ row.warrantExamineReasons || '-' }}</template>
          </el-table-column>

          <el-table-column prop="name" align="left" label="操作" min-width="240" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.edit]"
                @click="openDialog('CheckBuildingErrorDialog', { listId: row.id, type: 'edit' })">修改</el-button>
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.delete]"
                @click="deleteClick(row)">删除</el-button>
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.see_info]"
                @click="detailClick(row)">查看详情</el-button>
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.recall]"
                @click="rejectClick(row)">撤回</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增修改 -->
    <!-- 纠错 -->
    <!-- <CheckAddErrorDialog
                                      v-if="dialogState.showAddDialog"
                                      :type="dialogState.dialogType"
                                      :data="dialogState.dialogData"
                                      @on-cancel="dialogState.showAddDialog = false"
                                    /> -->

    <!-- 新增&编辑 楼盘字典纠错 -->
    <CheckBuildingErrorDialog v-if="dialog[`CheckBuildingErrorDialog`]" :type="dialog.row.type"
      :list-id="dialog.row.listId" @close="closeDialog(`CheckBuildingErrorDialog`)"
      @submit="closeDialog(`CheckBuildingErrorDialog`), getList()" />

    <!-- 详情 -->
    <DetailDialog v-if="dialogState.detailDialog" :id="dialogState.dialogData.id"
      @on-cancel="dialogState.detailDialog = false" />
  </div>
</template>
<style lang="scss" scoped>
.search-tung {
  display: flex;

  .img {
    cursor: pointer;
  }
}
</style>

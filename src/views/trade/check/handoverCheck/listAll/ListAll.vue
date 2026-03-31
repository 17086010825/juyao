<!--
 * @Description: 交接单审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 16:30:19
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import RejectDialog from '@/components/Reject/RejectDialog.vue'
import { handoverSlipPage, handoverSlipPass } from '@/api/trade/check'
import { successMessage } from '@/utils/message'
import { PERM } from '@/directives/permission/Perm'
import useEnum from '@/hook/useEnum'
const { openDialog, closeDialog, dialog } = useDialog()
const { enumMap, initEnum } = useEnum()
const listQuery = reactive({
  makerUserId: '',
  makerUserIdList: [],
  makerDeptId: '',
  makerDeptIdList: [],
  checkUserId: '',
  checkUserIdList: [],
  checkDeptId: '',
  checkDeptIdList: [],
  dealCode: '',
  dealType: '',
  makerDates: [],
  checkDates: [],
  checkStatus: '',
})
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(handoverSlipPage, listQuery)
async function onPass(row) {
  await handoverSlipPass({
    recordId: row.recordId,
    version: row.version,
  })
  successMessage('操作成功')
  onSearch()
}
async function onReject() {
  closeDialog('reject')
  successMessage('操作成功')
  onSearch()
}
watch(
  () => listQuery.makerUserIdList,
  () => {
    listQuery.makerUserId =
      listQuery.makerUserIdList[listQuery.makerUserIdList.length - 1]
  },
  { deep: true },
)
watch(
  () => listQuery.makerDeptIdList,
  () => {
    listQuery.makerDeptId =
      listQuery.makerDeptIdList[listQuery.makerDeptIdList.length - 1]
  },
  { deep: true },
)
watch(
  () => listQuery.checkUserIdList,
  () => {
    listQuery.checkUserId =
      listQuery.checkUserIdList[listQuery.checkUserIdList.length - 1]
  },
  { deep: true },
)
watch(
  () => listQuery.checkDeptIdList,
  () => {
    listQuery.checkDeptId =
      listQuery.checkDeptIdList[listQuery.checkDeptIdList.length - 1]
  },
  { deep: true },
)
~(async () => {
  onSearch()
  initEnum()
})()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="listQuery.dealCode"
                class="w-0 flex-grow"
                placeholder="请填写交易编号"
              />
            </QueryItem>
            <QueryItem label="交易类型">
              <el-select
                v-model="listQuery.dealType"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in []"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="申请人">
              <PeopleSearch
                v-model="listQuery.makerUserIdList"
                ref="peopleSearchRef"
              />
            </QueryItem>
            <QueryItem label="申请人部门">
              <DeptSearch
                v-model="listQuery.makerDeptIdList"
                ref="deptSearchRef"
              />
            </QueryItem>
            <QueryItem label="申请时间">
              <div class="flex w-full">
                <el-date-picker
                  v-model="listQuery.makerDates"
                  type="datetimerange"
                  unlink-panels
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  size="default"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                />
              </div>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="审核人">
              <PeopleSearch v-model="listQuery.checkUserIdList" />
            </QueryItem>

            <QueryItem label="审核时间">
              <div class="flex w-full">
                <el-date-picker
                  v-model="listQuery.checkDates"
                  type="datetimerange"
                  unlink-panels
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  size="default"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                />
              </div>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" max-height="600px">
          <el-table-column prop="dealCode" label="交易编号" min-width="100px" />
          <el-table-column
            prop="dealTypeName"
            label="交易类型"
            min-width="100px"
          />
          <el-table-column
            prop="createByName"
            label="申请人"
            min-width="100px"
          />
          <el-table-column
            prop="createByDeptName"
            label="申请人部门"
            min-width="100px"
          />
          <el-table-column
            prop="createTime"
            label="申请时间"
            min-width="100px"
          />
          <el-table-column prop="url" label="图片" min-width="100px">
            <template #default="{ row }">
              <el-image :src="row.url" style="width: 50px; height: 50px" />
            </template>
          </el-table-column>
          <el-table-column prop="checkStatuss" label="状态" min-width="100px">
            <template #default="{ row }">
              {{ row.checkStatuss[0]?.checkStatusName ?? '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="checkStatuss" label="审核人" min-width="100px">
            <template #default="{ row }">
              {{ row.checkStatuss[0]?.checkUserName ?? '-' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="checkStatuss"
            label="审核时间"
            min-width="100px"
          >
            <template #default="{ row }">
              {{ row.checkStatuss[0]?.checkDate ?? '-' }}
            </template>
          </el-table-column>

          <el-table-column
            fixed="right"
            min-width="120"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button
                link
                type="success"
                @click="onPass(row)"
                v-auth="[row.butPcPerm, PERM.flow_adopt]"
                >通过</el-button
              >
              <el-button
                link
                type="danger"
                @click="openDialog('reject', row)"
                v-auth="[row.butPcPerm, PERM.flow_reject]"
                >驳回</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!--
     组件名称  驳回原因弹窗
     :visible 控制弹窗的显示隐藏
     :loading 提交按钮的loading控制
     @close   处理弹窗的管理
     @submit  处理弹窗的提交，会传回驳回原因
   -->
    <RejectDialog
      v-if="dialog['reject']"
      :field="'content'"
      :fetch-fn="'handoverSlipCheckReject'"
      :params="{
        recordId: dialog.row.recordId,
        content: '',
        version: dialog.row.version,
      }"
      :text-required="true"
      @close="closeDialog('reject'), onSearch()"
      @submit="onReject"
    />
  </div>
</template>

<style lang="scss" scoped></style>

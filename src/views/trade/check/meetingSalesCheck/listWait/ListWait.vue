<!--
 * @Description: 成销审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 16:30:49
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import RejectDialog from '@/components/Reject/RejectDialog.vue'
import { saleConfirmCheckPage, saleConfirmCheckPass } from '@/api/trade/check'
import { successMessage } from '@/utils/message'
import { PERM } from '@/directives/permission/Perm'
import { jumpTradeDetail } from '@/utils/trade'
const { openDialog, closeDialog, dialog } = useDialog()
const listQuery = reactive({
  // 状态写死 ‘’全部0待审核1通过2驳回
  checkStatus: 0,
  //
  createTimes: [],
  makerDates: [],
  dateKey: 'createTimes',
  deptKey: '',
  dealCode: '',
  makerUserId: '',
  makerUserIdList: [],
  makerDeptId: '',
  makerDeptIdList: [],
  villageName: '',
  guestName: '',
  tungNo: '',
  tungUnit: '',
  houseNo: '',
})
const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  requestColumnsChange,
  initTableColumns,
} = useList(saleConfirmCheckPage, listQuery, 'sale_confirm_flow')
async function onPass(row) {
  await saleConfirmCheckPass({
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
onSearch()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @refresh-column="initTableColumns"
      @columns-change="requestColumnsChange"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @search="onSearch" @reset="onReset" :has-more="false">
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="listQuery.dealCode"
                placeholder="请填写编号交易编号"
              />
            </QueryItem>
            <QueryItem label="日期类型">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="daterange"
                idKey="date"
                chooseKey="dateKey"
                :keyOptions="[
                  { code: 'createTimes', label: '创建日期' },
                  { code: 'makerDates', label: '申请日期' },
                ]"
              />
            </QueryItem>
            <QueryItem label="申请人">
              <InputBox
                :formData="listQuery"
                type="peopleSearch"
                idKey="makerUserId"
              />
            </QueryItem>
            <QueryItem label="申请部门">
              <InputBox
                :formData="listQuery"
                type="deptSearch"
                idKey="makerDeptId"
              />
            </QueryItem>
            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.villageName"
                placeholder="请填写小区姓名，模糊查询"
              />
            </QueryItem>
            <QueryItem label="客户姓名">
              <el-input
                v-model="listQuery.guestName"
                placeholder="请填写楼盘姓名，模糊查询"
              />
            </QueryItem>
            <QueryItem label="作栋信息">
              <el-input v-model="listQuery.tungNo" placeholder="栋" />
              <el-input v-model="listQuery.tungUnit" placeholder="单元" />
              <el-input v-model="listQuery.houseNo" placeholder="房号" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" max-height="600px">
          <el-table-column
            v-for="item in columnList.filter((e) => e.flagShow)"
            :key="item.fieldName"
            :prop="item.fieldName"
            :min-width="item.width"
            :label="item.fieldValue"
          >
            <template v-if="item.fieldName === 'dealCode'" #default="{ row }">
              <el-link v-if="true" type="primary" @click="jumpTradeDetail(row)">
                {{ row.dealCode }}</el-link
              >
              <div v-else>{{ row.dealCode }}</div>
            </template>
            <template
              v-else-if="item.fieldName === 'confirmUrl'"
              #default="{ row }"
            >
              <el-image
                :src="row.confirmUrl"
                :preview-src-list="[row.confirmUrl]"
                style="width: 50px; height: 50px"
              />
            </template>
            <template
              v-else-if="item.fieldName === 'checkStatus'"
              #default="{ row }"
            >
              {{ row.checkStatus }}
            </template>

            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column
            fixed="right"
            min-width="130"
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
      :fetch-fn="'advanceCheckCheckReject'"
      :params="{
        recordId: dialog.row.recordId,
        content: '',
        version: dialog.row.version,
      }"
      :text-required="true"
      @close="closeDialog('reject')"
      @submit="onReject"
    />
  </div>
</template>

<style lang="scss" scoped></style>

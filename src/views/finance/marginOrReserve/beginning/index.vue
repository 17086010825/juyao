<!--
 * @Author: bowen
 * @Date: 2022-09-20 16:35:25
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 20:05:06
 * @Description: 期初保证金/储备金
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useBeginning from '@/views/finance/marginOrReserve/beginning/hook/useBeginning'
import BeginningDialog from '@/views/finance/marginOrReserve/beginning/dialog/BeginningDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  beginningState,
  getList,
  setMaxHeight,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  handleCheck,
  handleDelete,
} = useBeginning()

watch(
  () => beginningState.search.selectUserIds,
  (nVal) => {
    beginningState.search.selectUserId =
      nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)
watch(
  () => beginningState.search.deptIds,
  (nVal) => {
    beginningState.search.deptId =
      nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)

onBeforeMount(() => {
  getList()
})
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :total="beginningState.total"
      :current="beginningState.search.current"
      :size="beginningState.search.size"
      content-padding="0"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="true"
          :has-add="true"
          add-perm-name="bondPeriod:save"
          @add="
            openDialog('BeginningDialog', { title: '添加保证金', type: 'add' })
          "
          @search="handleSearch"
          @reset="handleReset"
        >
          <template #show>
            <QueryItem label="搜索类型">
              <el-input
                v-model="beginningState.search.code"
                placeholder="请输入编号"
              >
                <template #prepend>
                  <el-select
                    v-model="beginningState.search.codeType"
                    style="width: 115px"
                  >
                    <el-option label="单据编号" :value="1" />
                    <el-option label="用户编号" :value="2" />
                  </el-select>
                </template>
              </el-input>
            </QueryItem>
            <QueryItem label="人员选择" label-width="70">
              <el-select
                v-model="beginningState.search.userType"
                placeholder="请选择"
                filterable
                class="jy-mixin-select"
              >
                <el-option label="用户姓名" :value="1" />
                <el-option label="审核人" :value="2" />
              </el-select>
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="beginningState.search.selectUserIds"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="日期类型" label-width="70">
              <el-select
                v-model="beginningState.search.dateType"
                placeholder="请选择"
                filterable
                class="jy-mixin-select"
              >
                <el-option label="录入日期" :value="1" />
                <el-option label="审核时间" :value="2" />
              </el-select>
              <el-date-picker
                v-model="beginningState.search.dates"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :shortcuts="shortcuts"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="用户部门">
              <DeptSearch
                ref="deptSearchRef"
                check-strictly
                v-model="beginningState.search.deptIds"
              />
            </QueryItem>
            <QueryItem label="类型搜索">
              <el-select
                v-model="beginningState.search.bondType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option label="保证金" :value="0" />
                <el-option label="储备金" :value="1" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="beginningState.tableData"
        :max-height="beginningState.maxHeight"
      >
        <el-table-column label="单据编号" min-width="150" prop="bondCode">
          <template #default="scope">
            <el-link type="primary">{{ scope.row.bondCode }}</el-link>
          </template>
        </el-table-column>
        <el-table-column label="录入时间" min-width="110" prop="payTime" />
        <el-table-column label="审核状态" min-width="90" prop="checkStatus">
          <template #default="scope">
            <dot-status :status="scope.row.checkStatus">
              {{ scope.row.checkStatusName }}
            </dot-status>
          </template>
        </el-table-column>
        <el-table-column label="用户编号" min-width="120" prop="userName" />
        <el-table-column label="用户姓名" min-width="90" prop="userRealName" />
        <!-- <el-table-column label="区域" min-width="90" prop="depParentName" /> -->
        <el-table-column
          label="门店"
          min-width="120"
          show-overflow-tooltip
          prop="departmentName"
        />
        <el-table-column
          label="收款方式"
          min-width="120"
          prop="paymentTypeName"
        />
        <el-table-column
          label="金额(元)"
          min-width="100"
          prop="bondDetailedBond"
        >
          <template #default="scope">{{ scope.row.bondDetailedBond }}</template>
        </el-table-column>
        <el-table-column
          label="理由"
          min-width="120"
          prop="reason"
          show-overflow-tooltip
        />
        <el-table-column label="审核人" min-width="90" prop="checkUserName" />
        <el-table-column label="审核时间" min-width="160" prop="checkDate" />
        <el-table-column prop="name" label="操作" min-width="150" fixed="right">
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.flow_adopt]"
              link
              type="success"
              @click="handleCheck(row.id)"
              >审核</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="
                openDialog('BeginningDialog', {
                  ...row,
                  listId: row.id,
                  title: '编辑保证金',
                  type: 'edit',
                })
              "
              >修改</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.delete]"
              link
              type="danger"
              @click="handleDelete(row.id, row.version)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 新增&编辑保证金 -->
    <BeginningDialog
      v-if="dialog[`BeginningDialog`]"
      :title="dialog.row.title"
      :type="dialog.row.type"
      :list-id="dialog.row.listId"
      :data="dialog.row"
      @close="closeDialog('BeginningDialog')"
      @submit="
        () => {
          closeDialog('BeginningDialog')
          getList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped></style>

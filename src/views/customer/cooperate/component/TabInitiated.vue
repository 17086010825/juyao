<!--
 * @Description: 合作客-我发起的
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 14:25:24
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 13:46:53
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import useTabInitiated from '@/views/customer/cooperate/hook/useTabInitiated'
import CooperateDetailDialog from '@/views/customer/cooperate/dialog/CooperateDetailDialog.vue'
import PartnerDialog from '@/views/customer/source/management/dialog/PartnerDialog.vue'
import InviteSelectDialog from '@/views/customer/cooperate/dialog/InviteSelectDialog.vue'

const emits = defineEmits(['close', 'submit'])
const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const {
  enumMap,
  columnList,
  initiatedState,
  setMaxHeight,
  initColumns,
  initEnums,
  getList,
  handleReset,
  handleSearch,
  handleRestartPartner,
  handleCurrentChange,
  handleSizeChange,
  requestColumnsChange,
  handleCancelCooperate,
  handleSortChange
} = useTabInitiated()

const init = () => {
  initEnums()
  initColumns()
  getList()
}

const handlePartnerDialogSubmit = () => {
  closeDialog('partnerDialog')
  getList()
}

init()
</script>

<template>
  <div>
    <TableBox :total="initiatedState.total" :current="initiatedState.search.current" :size="initiatedState.search.size"
      :columns="columnList" content-padding="0" @ready="setMaxHeight" @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange" @columnsChange="requestColumnsChange" @refreshColumn="initColumns">
      <template #header>
        <QueryBox :has-more="false" @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="客源">
              <el-input v-model="initiatedState.search.guestInfo" placeholder="客源名称会电号模糊搜索" />
            </QueryItem>
            <QueryItem label="客户意愿">
              <el-select v-model="initiatedState.search.demandLevel" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['DemandLevelEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="需求类型">
              <el-select v-model="initiatedState.search.demandType" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['NeedTypeEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="状态">
              <el-select v-model="initiatedState.search.status" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['PublishersStatusEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="发起时间">
              <el-date-picker v-model="initiatedState.search.publisherTime" type="daterange" unlink-panels
                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" :shortcuts="shortcuts" size="default"
                format="YYYY/MM/DD" value-format="YYYY-MM-DD" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table ref="tableRef" border row-key="id" :data="initiatedState.tableData" :max-height="initiatedState.maxHeight"
        @sort-change="handleSortChange">
        <el-table-column v-for="item in columnList.filter((v) => v.flagShow === 1)" :key="item.fieldName"
          :prop="item.fieldName" :label="item.fieldValue" :min-width="item.width || 100"
          :sortable="item.flagSort ? 'custom' : false" :fixed="item.fixed !== 'none' ? item.fixed : false"
          :align="item.position">
          <!-- 客源 -->
          <template v-if="item.fieldName === 'guestName'" #default="{ row }">
            <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
              <el-button link type="primary"
                @click="jumpQuery('customerDetail', { guestId: row.guestId, isFromCooperate: 1 })">{{ row[item.fieldName]
                }}</el-button>
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 意愿 -->
          <template v-else-if="item.fieldName === 'demandLevel'" #default="{ row }">
            <div class="child-row-wrap">
              <div v-for="(c, index) in row.details" :key="index" class="child-row">
                <el-rate :model-value="c[`demandLevel`]" :max="3" size="large" disabled text-color="#ff9900"
                  disabled-void-color="#ccc" />
              </div>
            </div>
          </template>
          <!-- 详细需求 -->
          <template v-else-if="item.fieldName === 'details'" #default="{ row }">
            <div class="child-row-wrap">
              <div v-for="(c, index) in row.details" :key="index" class="child-row">
                <span>{{ c[`togetherDetails`] }}</span>
              </div>
            </div>
          </template>
          <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
        </el-table-column>
        <el-table-column label="操作" min-width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button v-auth="[row.butPcPerm, PERM.list_detail]" link type="primary"
              @click="openDialog('cooperateDetailDialog', row)">合作详情</el-button>
            <el-button v-auth="[row.butPcPerm, PERM.cancel]" link type="primary"
              @click="handleCancelCooperate(row)">取消</el-button>
            <el-button v-auth="[row.butPcPerm, PERM.edit]" link type="primary"
              @click="openDialog('partnerDialog', { ...row, type: 'edit' })">编辑</el-button>
            <el-button v-auth="[row.butPcPerm, PERM.continue_invite]" link type="primary"
              @click="openDialog('inviteSelectDialog', { ...row, type: 'add' })">继续邀请</el-button>
            <el-button v-auth="[row.butPcPerm, PERM.restart]" link type="primary"
              @click="handleRestartPartner(row)">重新发起</el-button>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 查看合作详情 -->
    <CooperateDetailDialog v-if="dialog['cooperateDetailDialog']" type="initiated" :show-invite-detail="true"
      :cooperate-id="dialog.row.id" @close="closeDialog('cooperateDetailDialog')" />

    <!-- 编辑合作客 -->
    <PartnerDialog v-if="dialog['partnerDialog']" :guest-id="dialog.row.guestId" :cooperate-id="dialog.row.id"
      :type="dialog.row.type" :version="dialog.row.version" @close="closeDialog('partnerDialog')"
      @submit="handlePartnerDialogSubmit" />

    <!-- 继续邀请合作客 -->
    <InviteSelectDialog v-if="dialog['inviteSelectDialog']" :cooperate-id="dialog.row.id"
      :invite-type="dialog.row.receiverType === 1 ? 'person' : 'department'" :version="dialog.row.version"
      @close="closeDialog('inviteSelectDialog')" @submit="handleDialogSubmit('inviteSelectDialog', emits)" />
  </div>
</template>

<style lang="scss" scoped>
.child-row-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;

  .child-row {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    line-height: 40px;
  }
}
</style>

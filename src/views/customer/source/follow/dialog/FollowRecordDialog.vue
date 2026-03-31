<!--
 * @Description: 查看跟进记录dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 14:54:09
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-19 10:45:00
-->
<script setup lang="ts">
import useFollowRecordDialog from '@/views/customer/source/follow/hook/useFollowRecordDialog'
import { isLoading as loading } from '@/utils/http'
import { shortcuts } from '@/utils/utils'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
})
const {
  initEnums,
  getList,
  enumMap,
  followRecordState,
  closeFollowRecordDialog,
  setMaxHeight,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
} = useFollowRecordDialog()

const init = () => {
  followRecordState.search.demandId = props.demandId
  followRecordState.search.guestId = props.guestId
  initEnums()
  getList()
}
init()
</script>

<template>
  <div v-loading="loading" class="follow-record-dialog">
    <el-dialog
      :model-value="true"
      draggable
      fullscreen
      width="460px"
      title="跟进记录"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeFollowRecordDialog(emits)
        }
      "
    >
      <TableBox
        :show-setting="false"
        :total="followRecordState.total"
        :current="followRecordState.search.current"
        :size="followRecordState.search.size"
        content-padding="0"
        @ready="setMaxHeight"
        @currentChange="handleCurrentChange"
        @sizeChange="handleSizeChange"
      >
        <template #header>
          <QueryBox :has-more="false" @search="handleSearch" @reset="handleReset">
            <template #show>
              <QueryItem label="跟进方式" width-percent="20%">
                <el-select
                  v-model="followRecordState.search.followType"
                  placeholder="请选择"
                  filterable
                  multiple
                  collapse-tags
                  collapse-tags-tooltip
                  class="jy-el-select"
                >
                  <el-option
                    v-for="item in enumMap['follow_type']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="跟进人" width-percent="20%">
                <PeopleSearch ref="peopleSearchRef" v-model="followRecordState.search.followBrokers" multiple />
              </QueryItem>
              <QueryItem label="跟进时间" width-percent="25%">
                <el-date-picker
                  v-model="followRecordState.search.followTime"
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
            </template>
          </QueryBox>
        </template>
        <el-table
          ref="tableRef"
          border
          row-key="id"
          :data="followRecordState.tableData"
          :max-height="followRecordState.maxHeight"
        >
          <el-table-column prop="followTime" label="跟进时间" min-width="100" />
          <el-table-column prop="followTypeName" label="跟进方式" min-width="100" />
          <el-table-column prop="followRemark" label="跟进内容" min-width="160" />
          <el-table-column prop="createByName" label="跟进人" min-width="100" />
          <el-table-column prop="createDeptName" label="跟进人所在部门" min-width="100" />
          <el-table-column label="操作" min-width="100" align="center" fixed="right">
            <template #default="{ row }">
              <!-- TODO: -->
              <el-button link type="primary">下载{{ row.AAAAA }}</el-button>
              <!-- TODO: -->
              <el-button link type="primary">语音转文字</el-button>
            </template>
          </el-table-column>
        </el-table>
      </TableBox>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.follow-record-dialog {
  :deep(.el-dialog__body) {
    padding-top: 10px;
    padding-bottom: 0;
  }
}
</style>

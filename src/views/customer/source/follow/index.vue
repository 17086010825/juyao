<!--
 * @Description: 跟进记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 11:20:33
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 08:53:27
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import useLocation from '@/hook/useLocation'
import { PERM } from '@/directives/permission/Perm'
import { useFollowRecordStore } from '@/views/customer/source/follow/store/useFollowRecordStore'

const { params } = useLocation()
const { jumpQuery } = useJump()
const {
  enumMap,
  getList,
  initEnums,
  initColumns,
  columnList,
  handleReset,
  handleSearch,
  setMaxHeight,
  followRecordState,
  handleSizeChange,
  handleCurrentChange,
  requestColumnsChange,
  handleSortChange
} = useFollowRecordStore()

const init = async () => {
  await initEnums()
  await initColumns()
  // 客源详情跳转来的
  followRecordState.search.demandId = params.demandId || null
  getList()
}

init()

watch(
  () => followRecordState.search.followBrokers,
  (nVal) => {
    followRecordState.search.followBroker = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)

// 监听需求id变化
watch(
  () => params.demandId,
  (nVal) => {
    followRecordState.search.demandId = nVal
  }
)
</script>

<template>
  <div class="follow-container">
    <TableBox :total="followRecordState.total" :current="followRecordState.search.current"
      :size="followRecordState.search.size" :columns="columnList" content-padding="0" @ready="setMaxHeight"
      @currentChange="handleCurrentChange" @sizeChange="handleSizeChange" @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns">
      <template #header>
        <QueryBox :has-more="false" @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="跟进客户">
              <el-input v-model.trim="followRecordState.search.guestName" placeholder="客源名称模糊搜索" />
            </QueryItem>
            <QueryItem label="联系电话">
              <el-input v-model.trim="followRecordState.search.guestTel" placeholder="客源电话模糊搜索" />
            </QueryItem>
            <QueryItem label="跟进方式">
              <el-select v-model="followRecordState.search.followType" placeholder="请选择" filterable multiple collapse-tags
                collapse-tags-tooltip class="jy-el-select">
                <el-option v-for="item in enumMap['follow_type']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="跟进人">
              <PeopleSearch ref="peopleSearchRef" v-model="followRecordState.search.followBrokers" multiple />
            </QueryItem>
            <QueryItem label="跟进时间">
              <el-date-picker v-model="followRecordState.search.followTime" type="daterange" unlink-panels
                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" :shortcuts="shortcuts" size="default"
                format="YYYY/MM/DD" value-format="YYYY-MM-DD" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table ref="tableRef" border row-key="id" :data="followRecordState.tableData"
        :max-height="followRecordState.maxHeight" @sort-change="handleSortChange">
        <el-table-column v-for="item in columnList.filter((v) => v.flagShow === 1)" :key="item.fieldName"
          :prop="item.fieldName" :label="item.fieldValue" :min-width="item.width || 100"
          :sortable="item.flagSort ? 'custom' : false" :fixed="item.fixed !== 'none' ? item.fixed : false"
          :align="item.position">
          <!-- TODO:跟进内容里有播放录用功能，列表配置项需要调整 -->
          <!-- 跟进客户 跳转详情 -->
          <template v-if="item.fieldName === 'guestName'" #default="{ row }">
            <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
              <el-button link type="primary" @click="jumpQuery('customerDetail', { guestId: row.guestId })">{{
                row[item.fieldName]
              }}</el-button>
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
        </el-table-column>
        <el-table-column label="操作" min-width="100" align="center" fixed="right">
          <template #default="{ row }">
            <!-- TODO: 未开发-->
            <el-button v-auth="[row.butPcPerm, PERM.download]" link type="primary">下载{{ row.AAAAA }}</el-button>
            <!-- TODO: 未开发 -->
            <el-button v-auth="[row.butPcPerm, PERM.speech_to_text]" link type="primary">语音转文字</el-button>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped>
.follow-container {}
</style>

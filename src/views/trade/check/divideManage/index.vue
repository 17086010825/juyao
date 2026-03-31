<!--
 * @Description: 分成管理
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-07 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 14:08:04
-->

<script lang="ts" setup>
import { sharesPage } from '@/api/trade/check'
import useEnum from '@/hook/useEnum'
import { useList } from '@/hook/useTable/useList'
import { successMessage } from '@/utils/message'
import Detail from './components/Detail.vue'
import { ElMessageBox } from 'element-plus'
import { reactive } from 'vue'
import { sharesSetUpdate, sharesSetEndUpdateUpdate } from '@/api/trade/check'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import { jumpTradeDetail } from '@/utils/trade'
const { dialog, openDialog, closeDialog } = useDialog()
const { enumMap, initEnum } = useEnum()
const dateOptions = [
  { label: '交易创建时间', code: 'deal_maker_date' },
  { label: '业务项目单创建时间 ', code: 'business_maker_date' },
  { label: '第一次时间', code: 'maker_date' },
  { label: '最后一次时间', code: 'maker_last_date' },
  { label: '可修改时间', code: 'sure_update_date' },
]
const codeOptions = [
  { code: 'deal_code', label: '交易编号' },
  { code: 'businessVoucherCode', label: '业务项目单编号' },
]
const listQuery = reactive({
  dealType: '',
  makerUserId: '',
  makerUserIdList: '',
  makerDeptId: '',
  makerDeptIdList: [],
  projectType: '',
  shareStatus: '',
  searchCode: {
    searchKey: '',
    value: '',
  },
  searchDate: {
    searchKey: '',
    queryDate: [],
  } as any,
  codeKey: '',

  dateKey: '',
  deal_maker_date: '',
  business_maker_date: '',
  maker_date: '',
  maker_last_date: '',
  sure_update_date: '',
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
} = useList(sharesPage, listQuery, 'share_manager')

watchEffect(() => {
  const dateValue = dateOptions.find((e) => listQuery[e.code])
  const codeValue = codeOptions.find((e) => listQuery[e.code])
  listQuery.searchDate = {
    searchKey: listQuery.dateKey,
    queryDate: dateValue ? listQuery[dateValue.code] : [],
  }
  listQuery.searchCode = {
    searchKey: listQuery.codeKey,
    value: codeValue ? listQuery[codeValue.code] : '',
  }
})
function setEditable(row) {
  ElMessageBox.confirm('确定要置为可修改状态吗?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await sharesSetUpdate(row)
    onSearch()
    successMessage('修改成功')
  })
}

function viewDivision(row) {
  // code to view the division
  openDialog('detail', row)
}

function endModification(row) {
  ElMessageBox.confirm('确定要立刻结束修改中状态吗?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await sharesSetEndUpdateUpdate(row)
    onSearch()
    successMessage('修改成功')
  })
}
onSearch()
initEnum()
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
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="交易类型">
              <el-select
                v-model="listQuery.dealType"
                placeholder="请选择交易类型"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['DealTypeEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="编号">
              <InputBox
                placeholder="请填写编号"
                :isCompose="true"
                :formData="listQuery"
                chooseKey="codeKey"
                :keyOptions="codeOptions"
              />
            </QueryItem>
            <QueryItem label="分成类型">
              <el-select
                v-model="listQuery.projectType"
                placeholder="请选择分成类型"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['ProjectTypeEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                v-model="listQuery.shareStatus"
                placeholder="请选择状态"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['DealShareStatusEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="分成设置人">
              <InputBox
                :formData="listQuery"
                :idKey="'makerUserId'"
                type="peopleSearch"
              />
            </QueryItem>
            <QueryItem label="所属部门">
              <InputBox
                :formData="listQuery"
                :idKey="'makerDeptId'"
                type="deptSearch"
              />
            </QueryItem>
            <QueryItem label="时间类型">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="daterange"
                chooseKey="dateKey"
                :keyOptions="dateOptions"
              />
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
              v-else-if="item.fieldName === 'checkStatus'"
              #default="{ row }"
            >
              {{ row.checkStatus }}
            </template>
            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column fixed="right" min-width="170" label="操作">
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="viewDivision(row)"
                v-auth="[row.butPcPerm, PERM.list_detail]"
                >查看分成</el-button
              >
              <el-button
                link
                type="warning"
                @click="setEditable(row)"
                v-auth="[row.butPcPerm, PERM.setCanEdit]"
                >置为可修改</el-button
              >
              <el-button
                link
                type="warning"
                @click="endModification(row)"
                v-auth="[row.butPcPerm, PERM.endEdit]"
              >
                结束修改</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <Detail
      v-if="dialog['detail']"
      @close="closeDialog('detail')"
      :row="dialog['row']"
    />
  </div>
</template>

<style lang="scss" scoped></style>

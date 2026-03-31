<!--
 * @Author: bowen
 * @Date: 2022-09-16 16:38:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-03 08:43:24
 * @Description: 端口审核
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDetailInfoModal, useState, useTable } from './hooks'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'

import IndexTable from './components/IndexTable.vue'
import DetailInfoModal from './components/DetailInfoModal.vue'
import CheckModal from './components/CheckModal.vue'
import RejectModal from '@/components/TableModal/RejectModal/RejectModal.vue'
import { applyDelete, noStatus, portReject } from '@/api/port'
import PortFailedReasonModal from './components/PortFailedReasonModal.vue'

const modalVisible = ref(false)
const dataId = ref()
const dataVersion = ref(null)

const rejectModal = reactive({
  id: null,
  visible: false,
  title: '',
  loading: false,
  version: 0,
})

const { enumMap, searchParams, getPortSupplierList } = useState()
const {
  tableData,
  listParams,
  totalPageMoney,
  tableTotal,
  isLoading,
  portFailedReason,
  getTableList,
  onUserSearch,
} = useTable({
  isCheckPage: true,
})

const { detailInfoModal, detailInfo, handleDetail } = useDetailInfoModal()

const clearDeptId = ref(false)
const clearFlag = ref(false)

getPortSupplierList()
getTableList()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  clearDeptId.value = !clearDeptId.value
  clearFlag.value = !clearFlag.value
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}
/**
 * @description: 审核
 * @return {*}
 */
const handleCheck = (row) => {
  dataId.value = row.id
  dataVersion.value = row.version
  modalVisible.value = true
}
/**
 * @description: 驳回
 * @return {*}
 */
const handleReject = (row) => {
  rejectModal.id = row.id
  rejectModal.version = row.version
  rejectModal.visible = true
  rejectModal.title = '驳回原因'
}
// 处理驳回意见提交
const handleRejectSubmit = (text) => {
  rejectModal.loading = true
  portReject({
    id: rejectModal.id,
    examineReasons: text,
    version: rejectModal.version,
  })
    .then((res) => {
      rejectModal.loading = false
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '驳回成功！',
        })
        rejectModal.visible = false
        getTableList()
      }
    })
    .catch(() => {
      rejectModal.loading = false
    })
}
/**
 * @description: 反审核
 * @return {*}
 */
const handleReverse = (row) => {
  ElMessageBox.confirm('确定反审核此项?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      isLoading.value = true
      return noStatus(row.id, row.version)
    })
    .then((res) => {
      isLoading.value = false
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '反审核成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      isLoading.value = false
    })
}
const handlePageChange = (page) => {
  listParams.current = page
  getTableList()
}
const sizeChange = (size) => {
  listParams.size = size
  getTableList()
}
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :show-export="true"
      :show-export-all="true"
      :show-add="false"
      :show-setting="false"
      :current="listParams.current"
      :size="listParams.size"
      @current-change="handlePageChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="true"
          add-name="用户查询"
          :has-add="true"
          addPermName=""
          @search="onSearch"
          @reset="onReset"
          @add="onUserSearch(searchParams)"
        >
          <template #show>
            <QueryItem label="用户姓名">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="searchParams.userIdList2"
              />
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select
                v-model="searchParams.checkStatus"
                style="width: 100%"
                placeholder="请选择"
                clearable
              >
                <el-option label="待审核" :value="2" />
                <el-option label="已审核" :value="3" />
                <el-option label="已作废" :value="4" />
                <el-option label="驳回" :value="5" />
              </el-select>
            </QueryItem>
            <QueryItem label="是否交款">
              <el-select
                v-model="searchParams.applyVerifyCheck"
                style="width: 100%"
                placeholder="是否交款"
                clearable
              >
                <el-option label="是" :value="1" />
                <el-option label="否" :value="0" />
              </el-select>
            </QueryItem>
            <QueryItem label="是否折单">
              <el-select
                v-model="searchParams.fractureRemind"
                style="width: 100%"
                placeholder="是否折单"
                clearable
              >
                <el-option label="是" :value="1" />
                <el-option label="否" :value="0" />
              </el-select>
            </QueryItem>
            <QueryItem label="审核人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="searchParams.checkUserIdList"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="申请编号">
              <el-input
                v-model="searchParams.applyCode"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="端口名称">
              <el-input
                v-model="searchParams.portName"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="端口代码">
              <el-input
                v-model="searchParams.portCode"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="绑定账号">
              <el-input
                v-model="searchParams.portBind"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="扣款人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="searchParams.userIdList"
              />
            </QueryItem>
            <QueryItem label="申请部门">
              <DeptSearch
                ref="deptSearchRef"
                v-model="searchParams.applyDeptList"
                check-strictly
              />
            </QueryItem>
            <QueryItem label="扣款部门">
              <DeptSearch
                ref="deptSearchRef"
                v-model="searchParams.subDeptList"
                check-strictly
              />
            </QueryItem>
            <QueryItem label="供应商">
              <el-select
                v-model="searchParams.portSupplier"
                placeholder="请选择"
                clearable
              >
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="端口类型">
              <el-select
                v-model="searchParams.portType"
                placeholder="请选择"
                clearable
              >
                <el-option label="续费" :value="0" />
                <el-option label="新开" :value="1" />
                <el-option label="叠加" :value="2" />
              </el-select>
            </QueryItem>
            <QueryItem label="扣款类型">
              <el-select
                v-model="searchParams.deductionType"
                placeholder="请选择"
                clearable
              >
                <el-option label="现金" :value="0" />
                <el-option label="扣工资" :value="1" />
                <el-option label="扣其他人" :value="2" />
              </el-select>
            </QueryItem>
            <QueryItem label="申请日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.dateStart"
                type="datetime"
                clearable
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="开始日期"
              />
              <div class="to">
                <IconifyIconOffline icon="SortUp" />
              </div>
              <el-date-picker
                v-model="searchParams.dateEnd"
                type="datetime"
                clearable
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="结束日期"
              />
            </QueryItem>
            <QueryItem label="审核日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.checkDateStart"
                type="datetime"
                clearable
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="开始日期"
              />
              <div class="to">
                <IconifyIconOffline icon="SortUp" />
              </div>
              <el-date-picker
                v-model="searchParams.checkDateEnd"
                type="datetime"
                clearable
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="结束日期"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <IndexTable
          :max-height="maxHeight"
          :data="tableData"
          @handle-details="handleDetail"
          @handle-check="handleCheck"
          @handle-reject="handleReject"
          @handle-reverse="handleReverse"
        />
      </template>
      <template #footer>
        <div>当前页金额合计：{{ totalPageMoney }}元</div>
      </template>
    </TableBox>
    <!-- 端口审核通过填写备注信息 -->
    <CheckModal
      :visible="modalVisible"
      :version="dataVersion"
      :data-id="dataId"
      @handle-modal-close="modalVisible = false"
      @after-modal-submit="getTableList()"
    />
    <!-- 驳回 -->
    <RejectModal
      :visible="rejectModal.visible"
      :title="rejectModal.title"
      :loading="rejectModal.loading"
      @handle-modal-close="rejectModal.visible = false"
      @submit="handleRejectSubmit"
    />
    <!-- 详情 -->
    <DetailInfoModal
      :visible="detailInfoModal.visible"
      :data="detailInfo.portBingVO"
      @handle-close="detailInfoModal.visible = false"
    />
    <!-- 用户搜索->端口查看 -->
    <PortFailedReasonModal
      :visible="portFailedReason.modalVisible"
      :data="portFailedReason.data"
      @handle-close="portFailedReason.modalVisible = false"
    />
  </div>
</template>

<style lang="scss" scoped>
.to {
  transform: rotateY(180deg) rotateZ(-90deg);
  width: 20px;
  height: 20px;
  margin: 6px;
}
</style>

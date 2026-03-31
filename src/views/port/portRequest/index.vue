<!-- 端口申请 -->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDetailInfoModal, useState, useTable } from './hooks'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import IndexTable from './components/IndexTable.vue'
import DetailInfoModal from './components/DetailInfoModal.vue'
import AddModal from './components/AddModal.vue'
import { applyDelete } from '@/api/port'

const props = defineProps({
  // 是否是端口审核页面 ，通过check校验
  checkPage: {
    type: Boolean,
    default: false,
  },
})

const modalVisible = ref(false)
const modalType = ref('add')
const editData = ref(null)

const { enumMap, searchParams, getPortSupplierList } = useState()
const {
  tableData,
  totalPageMoney,
  listParams,
  tableTotal,
  isLoading,
  getTableList,
} = useTable({
  isCheckPage: props.checkPage,
})

const { detailInfoModal, detailInfo, handleDetail } = useDetailInfoModal()

const clearDeptId = ref(false)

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
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}
/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modalVisible.value = true
  modalType.value = 'add'
  editData.value = {}
}
/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modalVisible.value = true
  modalType.value = 'edit'
  editData.value = row
}
/**
 * @description: 删除
 * @param {*} row
 * @return {*}
 */
const handleDelete = (row) => {
  ElMessageBox.confirm('确定作废此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return applyDelete(row.id, row.version) //  方法
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '作废成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '作废失败!',
      })
    })
}
/**
 * @description: 审核
 * @return {*}
 */
const handleCheck = (id) => {
  // this.dialogData = { id }
  // this.verifyConfirmDialog = true
}
const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}
const sizeChange = (size) => {
  listParams.size = size
  getTableList()
}

// 监听人员姓名搜索
watch(
  () => searchParams.userIdList2,
  (nVal) => {
    searchParams.userId = nVal[nVal.length - 1]
  },
)

// 监听扣款人搜索
watch(
  () => searchParams.userIdList,
  (nVal) => {
    searchParams.deductionUserId = nVal[nVal.length - 1]
  },
)

// 监听部门搜索
watch(
  () => searchParams.applyDeptList,
  (nVal) => {
    searchParams.userDeptId = nVal[nVal.length - 1]
  },
)

// 监听扣款人部门搜索
watch(
  () => searchParams.subDeptList,
  (nVal) => {
    searchParams.deductionDeptId = nVal[nVal.length - 1]
  },
)
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :show-toolbar="true"
      :show-export="checkPage"
      :show-export-all="checkPage"
      :show-setting="false"
      :current="listParams.current"
      :size="listParams.size"
      @current-change="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="true"
          :has-add="!checkPage"
          addPermName="portApplyVerify:save"
          @add="handleAdd"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="人员姓名">
              <PeopleSearch v-model="searchParams.userIdList2" />
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select
                v-model="searchParams.checkStatus"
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
                placeholder="是否交款"
                clearable
              >
                <el-option label="是" :value="1" />
                <el-option label="否" :value="0" />
              </el-select>
            </QueryItem>
            <QueryItem v-if="checkPage" label="是否折单">
              <el-select
                v-model="searchParams.fractureRemind"
                placeholder="是否折单"
                clearable
              >
                <el-option label="是" :value="1" />
                <el-option label="否" :value="0" />
              </el-select>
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
              <PeopleSearch v-model="searchParams.userIdList" />
            </QueryItem>
            <QueryItem label="申请部门">
              <DeptSearch
                v-model="searchParams.applyDeptList"
                placeholder="请选择"
                check-strictly
              />
            </QueryItem>
            <QueryItem label="扣款部门">
              <DeptSearch
                v-model="searchParams.subDeptList"
                placeholder="请选择"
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
                  v-for="item in enumMap['SupplierEnum']"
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
                <el-option
                  v-for="item in enumMap['PortTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="扣款类型">
              <el-select
                v-model="searchParams.deductionType"
                placeholder="请选择"
                clearable
              >
                <el-option
                  v-for="item in enumMap['PortDeductionEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="申请日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.applyVerifyDateStart"
                style="width: 40%"
                type="datetime"
                clearable
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="开始日期"
              />
              -
              <el-date-picker
                v-model="searchParams.applyVerifyDateEnd"
                style="width: 40%"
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
                style="width: 40%"
              />
              -
              <el-date-picker
                v-model="searchParams.checkDateEnd"
                type="datetime"
                clearable
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="结束日期"
                style="width: 40%"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <IndexTable
          :max-height="maxHeight"
          :data="tableData"
          :is-check-page="checkPage"
          @handle-details="handleDetail"
          @handle-edit="handleEdit"
          @handle-delete="handleDelete"
          @handle-check="handleCheck"
        />
      </template>
      <template v-if="checkPage" #footer>
        <div>当前页金额合计：{{ totalPageMoney }}元</div>
      </template>
    </TableBox>
    <AddModal
      :visible="modalVisible"
      :type="modalType"
      :edit-data="editData"
      @handle-add-modal-close="modalVisible = false"
      @after-modal-submit="getTableList()"
    />
    <DetailInfoModal
      :visible="detailInfoModal.visible"
      :is-check-page="checkPage"
      :data="detailInfo.portBingVO"
      @handle-close="detailInfoModal.visible = false"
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

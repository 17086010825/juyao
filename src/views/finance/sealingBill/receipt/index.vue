<template>
  <div>
    <QueryBox @search="onSearch" @reset="onReset">
      <template #show>
        <QueryItem label="单据编号" no-margin-bottom>
          <el-input v-model="search.sealCode" placeholder="请输入" />
        </QueryItem>
        <QueryItem label="房源编码" no-margin-bottom>
          <el-input v-model="search.houseCode" placeholder="请输入" />
        </QueryItem>
        <QueryItem label="审核状态" no-margin-bottom>
          <el-select
            v-model="search.checkStatus"
            class="w-full"
            placeholder="请选择"
          >
            <el-option
              v-for="item in enumMap['CheckStatusEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </QueryItem>
        <QueryItem label="封盘人">
          <PeopleSearch v-model="search.sealUserIdList" placeholder="请选择" />
        </QueryItem>

        <QueryItem label="封盘部门">
          <DeptSearch v-model="search.sealDeptIdList" placeholder="请选择" />
        </QueryItem>
      </template>
      <template #hide>
        <QueryItem label="小区名称">
          <el-select
            v-model="search.houseName"
            class="w-full"
            filterable
            remote
            placeholder="请选择"
            :remote-method="remoteMethod"
          >
            <el-option
              v-for="item in presellList"
              :key="item.code"
              :label="item.name"
              :value="item.name"
            />
          </el-select>
        </QueryItem>
        <QueryItem label="流水编号" no-margin-bottom>
          <el-input v-model="search.sealWater" placeholder="请输入" />
        </QueryItem>
        <QueryItem label="收款方式">
          <el-select
            v-model="search.collectionMode"
            class="w-full"
            placeholder="请选择"
          >
            <el-option
              v-for="item in enumMap['CollectionModeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </QueryItem>
        <QueryItem label="封盘日期">
          <el-date-picker
            v-model="search.sealDate"
            type="daterange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
          />
        </QueryItem>
        <QueryItem label="审核日期">
          <el-date-picker
            v-model="search.checkDate"
            type="daterange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
          />
        </QueryItem>
      </template>
    </QueryBox>
    <!-- 表格 -->
    <TableBox
      :show-setting="false"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <el-table :data="list">
        <el-table-column label="单据编号" min-width="200">
          <template #default="scope">
            {{ scope.row.sealCode || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="单据日期" min-width="160">
          <template #default="scope">
            {{ scope.row.sealDate || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="封盘人名称" min-width="130">
          <template #default="scope">
            {{ scope.row.sealUserName || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="封盘人部门" min-width="240">
          <template #default="scope">
            {{ scope.row.sealDept || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="封盘到期日期" min-width="190">
          <template #default="scope">
            {{
              scope.row.sealExpireDate
                ? scope.row.sealExpireDate.split(' ')[0]
                : '-'
            }}
          </template>
        </el-table-column>
        <el-table-column label="流水编号" min-width="180">
          <template #default="scope">
            {{ scope.row.sealWater || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="房源编号" min-width="180">
          <template #default="scope">
            {{ scope.row.houseCode || '-' }}
          </template>
        </el-table-column>

        <el-table-column label="房源名称" min-width="180">
          <template #default="scope">
            {{ scope.row.houseName || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="封盘金额(元)" min-width="180">
          <template #default="scope">
            {{ scope.row.sealAmount || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="银行卡信息" min-width="180">
          <template #default="scope">
            {{ scope.row.bankInfo || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="审核状态" min-width="130">
          <template #default="scope">
            {{ scope.row.checkStatusName }}
          </template>
        </el-table-column>
        <el-table-column label="审核日期" min-width="190">
          <template #default="scope">
            {{ scope.row.checkDate || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="审核人名称" min-width="130">
          <template #default="scope">
            {{ scope.row.checkUserName || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="审核人部门" min-width="190">
          <template #default="scope">
            {{ scope.row.checkDept || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="收款方式" min-width="130">
          <template #default="scope">
            {{ scope.row.collectionModeName || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="是否返还" min-width="130">
          <template #default="scope">
            {{ scope.row.checkReturn == 0 ? '否' : '是' }}
          </template>
        </el-table-column>
        <el-table-column label="记账信息" min-width="180">
          <template #default="scope">
            {{ scope.row.account || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="备注" min-width="180">
          <template #default="scope">
            {{ scope.row.remark || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="180" fixed="right">
          <template #default="scope">
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.flow_adopt]"
              link
              type="success"
              @click="auditAdd(scope.row)"
            >
              审核
            </el-button>
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.flow_no_check]"
              link
              type="warning"
              @click="auditUnAdd(scope.row)"
              >反审核</el-button
            >
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.destroy]"
              link
              type="danger"
              @click="theAuditAdd(scope.row)"
              >作废</el-button
            >
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openDialog('visible', scope.row)"
              >修改</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
    <Edit
      v-if="dialog['visible']"
      dialog-type="edit"
      :row="dialog['row']"
      @close="closeDialog('visible')"
      @complete="closeDialog('visible'), onSearch()"
    />
  </div>
</template>

<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'

import moment from 'moment'
import {
  auditDate,
  getEnumeration,
  invalidAuditDate,
  saveList,
  sealList,
  selectCommunity,
  unAuditDate,
} from '@/api/dataDocking'
import { useList } from '@/hook/useTable/useList'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import useDialog from '@/hook/useDialog'
import useBank from '@/hook/useBank'
import Edit from '@/views/finance/sealingBill/receipt/components/Edit.vue'
import useEnum from '@/hook/useEnum'
const { dialog, openDialog, closeDialog } = useDialog()
const { enumMap, initEnum } = useEnum()
const data = reactive({
  tableData: [],
  auditStatus: [
    {
      value: 2,
      lable: '待审核',
    },
    {
      value: 3,
      lable: '已审核',
    },
    {
      value: 4,
      lable: '已作废',
    },
  ],
  // 收款方式
  collectionList: [],
  search: {
    checkStatus: '',
    collection: '',
    sealWater: '',
    endDate: '',
    sealCode: '',
    collectionMode: '',
    returnCode: '',
    houseCode: '',
    houseName: '',
    sealDate: [],
    checkDate: [],
    sealUserName: '',
    returnType: '',
    returnUserName: '',
    returnMode: '',
    cancelType: '',
    sealUserIdList: [],
    sealDeptIdList: [],
    sealUserId: '',
    sealParDeptId: '',
    sealDeptId: '',
  },
  leaveVisible: false,

  // loading: false,
  presellList: [],
  // leaveStatus: "",
  clearUserId: false,
  rules: {
    sealWater: [{ required: true, trigger: 'blur', message: '请输入流水号' }],
  },
})

const { auditStatus, collectionList, search, presellList, clearUserId, rules } =
  toRefs(data)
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
} = useList(sealList, data.search)
function formatDate(val) {
  return moment(val).format('YYYY-MM-DD')
}
// 审核
function auditAdd(row) {
  ElMessageBox.confirm('是否审核此数据？', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return auditDate({ id: row.id })
    })
    .then((res) => {
      successMessage('审核成功')
      onSearch()
    })
}
// 审核
function auditUnAdd(row) {
  ElMessageBox.confirm('是否反审核此数据？', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return unAuditDate({ id: row.id })
    })
    .then((res) => {
      successMessage('反审核成功')
      onSearch()
    })
}
// 作废   invalidAuditDate
function theAuditAdd(row) {
  ElMessageBox.confirm('是否作废此数据？', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return invalidAuditDate({ id: row.id })
    })
    .then((res) => {
      successMessage('作废成功')
      onSearch()
    })
}

// 选择小区
function remoteMethod(query) {
  if (query !== '') {
    selectCommunity(query).then((res) => {
      data.presellList = res.data
    })
  } else {
    return false
  }
}

watchEffect(() => {
  if (search.value.sealUserIdList.length) {
    search.value.sealUserId =
      search.value.sealUserIdList[search.value.sealUserIdList.length - 1]
  }
  // 封盘部门
  const sealDeptIdList = search.value.sealDeptIdList
  if (sealDeptIdList.length === 1) {
    search.value.sealParDeptId = sealDeptIdList[sealDeptIdList.length - 1]
  }
  // 子部门
  if (sealDeptIdList.length >= 2) {
    search.value.sealDeptId = sealDeptIdList[sealDeptIdList.length - 1]
  }
})

const init = async () => {
  await initEnum()
  await onSearch()
}

init()
</script>

<style lang="scss" scoped>
.w180 {
  width: 180px;
}
.listDate {
  font-size: 14px;
  color: #989ea6;
  text-align: right;
  span {
    margin-right: 24px;
    text-align: right;
  }
}
</style>

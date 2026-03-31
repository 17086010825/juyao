<!--
* @Description: 封盘返还单
* @version: 1.0
* @Author: 吴东宇
* @Date: 2023-02-06 14:16:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 20:18:14
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { successMessage } from '@/utils/message'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { ElMessageBox } from 'element-plus'
import {
  singleAuditDate,
  unInvalidAuditDate,
  unSealList,
  unSingleAuditDate,
} from '@/api/dataDocking'
import Edit from '@/views/finance/sealingBill/returnBill/components/Edit.vue'
import useEnum from '@/hook/useEnum'
import VoucherSearchDialog from '@/views/finance/sealingBill/returnBill/components/VoucherSearchDialog.vue'
const { openDialog, closeDialog, dialog } = useDialog()
const { enumMap, initEnum } = useEnum()
initEnum()
const search = reactive({
  sealCode: '',
  returnCode: '',
  startDate: '',
  endDate: '',
  startCheckDate: '',
  endCheckDate: '',
  houseCode: '',
  houseName: '',
  sealUserName: '',
  returnType: '',
  returnUserName: '',
  returnMode: '',
  checkStatus: '',
  cancelType: '',
  sealUserId: '',
  sealDeptId: '',
  returnUserId: '',
  returnDeptId: '',
  sealUserIdList: [],
  sealDeptIdList: [],
  returnUserIdList: [],
  returnDeptIdList: [],
  returnWarId: '',
  sealWarId: '',
})
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(unSealList, search)

function openAdd() {
  openDialog('new')
}
function openEdit(row) {
  openDialog('edit', row)
}
function closeAdd() {
  closeDialog('new')
}
function closeEdit() {
  closeDialog('edit')
}
function addComplete() {
  onSearch()
  closeAdd()
}
function editComplete() {
  onSearch()
  closeEdit()
}
// 审核
async function onCheck(row) {
  await singleAuditDate(row)
  onSearch()
  successMessage('审核成功')
}
// 反审核
async function onUnCheck(row) {
  await unSingleAuditDate(row)
  successMessage('反审核成功')
  onSearch()
}
// 作废
function onDestroy(row) {
  ElMessageBox.confirm('确定要作废吗？', {
    type: 'error',
  })
    .then(async () => {
      await unInvalidAuditDate({ id: row.id })
      onSearch()
      successMessage('作废成功')
    })
    .catch(() => ({}))
}
provide('enumMap', enumMap)
onSearch()
watchEffect(() => {
  console.log(search)
  if (search.sealUserIdList?.length >= 1) {
    search.sealUserId = search.sealUserIdList[search.sealUserIdList.length - 1]
  }
  if (search.sealDeptIdList?.length >= 1) {
    search.sealDeptIdList =
      search.sealDeptIdList[search.sealDeptIdList.length - 1]
  }
  if (search.returnUserIdList?.length >= 1) {
    search.returnUserId =
      search.returnUserIdList[search.returnUserIdList.length - 1]
  }
  if (search.returnDeptIdList?.length >= 1) {
    search.returnDeptId =
      search.returnDeptIdList[search.returnDeptIdList.length - 1]
  }
})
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
        <QueryBox
          has-add
          @search="onSearch"
          @add="openAdd"
          @reset="onReset"
          add-perm-name="XXX"
        >
          <template #show>
            <QueryItem label="返还编号">
              <el-input v-model="search.returnCode" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="房源编码">
              <el-input v-model="search.houseCode" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select
                v-model="search.checkStatus"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in [
                    {
                      value: 2,
                      label: '待审核',
                    },
                    {
                      value: 3,
                      label: '已审核',
                    },
                    {
                      value: 4,
                      label: '已作废',
                    },
                  ]"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="封盘人战区">
              <el-select v-model="search.sealWarId" class="w-full" clearable>
                <el-option
                  v-for="item in []"
                  :key="item.id"
                  :label="item.warZoneName"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="返还人战区">
              <el-select v-model="search.returnWarId" clearable class="w-full">
                <el-option
                  v-for="item in []"
                  :key="item.id"
                  :label="item.warZoneName"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="收款编号">
              <el-input v-model="search.sealCode" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="小区名称">
              <!-- <el-select
                v-model="search.houseName"
                class="w-full"
                filterable
                remote
                placeholder="请选择"
                :remote-method="remoteMethod"
                :loading="presellloading"
              >
                <el-option v-for="item in []" :key="item.code" :label="item.label" :value="item.name" />
              </el-select> -->
            </QueryItem>
            <QueryItem label="封盘人">
              <PeopleSearch
                v-model="search.sealUserIdList"
                class="w-full"
                placeholder="请选择"
              />
            </QueryItem>
            <QueryItem label="封盘部门">
              <DeptSearch
                v-model="search.sealDeptIdList"
                class="w-full"
                placeholder="请选择"
              />
            </QueryItem>
            <QueryItem label="返还类型">
              <el-select
                v-model="search.returnType"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['CollectionReturnTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="返还人">
              <PeopleSearch
                v-model="search.returnUserIdList"
                class="w-full"
                placeholder="请选择"
              />
            </QueryItem>
            <QueryItem label="返还部门">
              <DeptSearch
                v-model="search.returnDeptIdList"
                class="w-full"
                placeholder="请选择"
              />
            </QueryItem>
            <QueryItem label="返还方式">
              <el-select
                v-model="search.returnMode"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['CollectionReturnModeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="取消类型">
              <el-select
                v-model="search.cancelType"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['CollectionCancelTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="返还日期">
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
      </template>
      <template #default>
        <el-table :data="list">
          <el-table-column label="单据日期" min-width="150">
            <template #default="scope">
              {{ scope.row.returnDate || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="收款单编号" min-width="190">
            <template #default="scope">
              {{ scope.row.sealCode || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="返还单编号" min-width="190">
            <template #default="scope">
              {{ scope.row.returnCode || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="房源名称" min-width="180">
            <template #default="scope">
              {{ scope.row.houseName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="房源编号" min-width="180">
            <template #default="scope">
              {{ scope.row.houseCode || '-' }}
            </template>
          </el-table-column>

          <el-table-column label="封盘人" min-width="180">
            <template #default="scope">
              {{ scope.row.sealUserName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="封盘人部门" min-width="190">
            <template #default="scope">
              {{ scope.row.sealDept || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="封盘金额(元)" min-width="180">
            <template #default="scope">
              {{ scope.row.sealAmount || '-' }}
            </template>
          </el-table-column>

          <el-table-column label="返还金额(元)" min-width="180">
            <template #default="scope">
              {{ scope.row.returnAmount || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="返还人名称" min-width="180">
            <template #default="scope">
              {{ scope.row.returnUserName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="返还人部门" min-width="190">
            <template #default="scope">
              {{ scope.row.returnDept || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="返还类型" min-width="180">
            <template #default="scope">
              {{ scope.row.returnTypeName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="返还方式" min-width="180">
            <template #default="scope">
              {{ scope.row.returnModeName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="取消类型" min-width="180">
            <template #default="scope">
              {{ scope.row.cancelTypeName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="审核状态" min-width="180">
            <template #default="scope">
              {{ scope.row.checkStatusName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="审核人名称" min-width="180">
            <template #default="scope">
              {{ scope.row.checkUserName || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="审核人部门" min-width="190">
            <template #default="scope">
              {{ scope.row.checkDept || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="审核时间" min-width="180">
            <template #default="scope">
              {{ scope.row.checkDate || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="记账时间" min-width="180">
            <template #default="scope">
              {{ scope.row.account || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="备注" min-width="180">
            <template #default="scope">
              {{ scope.row.remark || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="操作" align="right" width="260" fixed="right">
            <template #default="scope">
              <el-button link type="success" @click="onCheck(scope.row)">
                审核
              </el-button>
              <!-- 隔月(隔天)不能反审， otherDay = true, 可以反审 -->
              <el-button link type="warning" @click="onUnCheck(scope.row)">
                反审核
              </el-button>
              <el-button link type="danger" @click="onDestroy(scope.row)">
                作废
              </el-button>
              <el-button link type="primary" @click="openEdit(scope.row)">
                修改
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <Edit
      v-if="dialog['edit']"
      :row="dialog['row']"
      :dialog-type="'edit'"
      @close="closeEdit"
      @complete="editComplete"
    />

    <!-- 新收款单信息 -->
    <VoucherSearchDialog
      v-if="dialog['new']"
      @determine="addComplete"
      @cancel="closeAdd"
    />
  </div>
</template>

<style lang="scss" scoped></style>

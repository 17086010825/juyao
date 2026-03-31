<!--
 * @Author: bowen
 * @Date: 2022-09-14 10:21:45
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-10 21:28:02
 * @Description: 缴费管理
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox, dayjs } from 'element-plus'
import { usePay, useState, useTable } from './hooks'
import { PERM } from '@/directives/permission/Perm'
import { payDelete, paySave, payStatus, payUpdate, payment } from '@/api/port'
import DotStatus from '@/components/DotStatus/index.vue'
const { enumMap, searchParams, getPortSupplierList } = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
const { account, payForm, payRules, getAccount } = usePay()

// 接口枚举
const portEnum = {
  add: { fn: paySave, msg: '新增' },
  edit: { fn: payUpdate, msg: '修改' },
  payment: { fn: payment, msg: '付款' },
}
// 新增/修改modal
const modalFormRef = ref(null)
// 付款modal
const modalPayFormRef = ref(null)
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  id: '',
  loading: false,
  rules: {
    payAmount: [
      { required: true, message: '请输入缴费金额(元)', trigger: 'change' },
    ],
    portSupplier: [
      { required: true, message: '请选择供应商', trigger: 'change' },
    ],
  },
  cancel: () => {
    modal.visible = false
  },
  submit: (fn: any) => {
    if (modal.status === 'payment') {
      modalPayFormRef.value.validate((state) => {
        if (state) {
          modal.loading = true
          const func = portEnum[modal.status].fn
          // 付款
          const findItem = account.value.find(
            (item) => item.cardCode === payForm.cardCode,
          )
          const query = {
            bankInfo: findItem.bankInfo,
            id: Number(payForm.id),
            cardCode: payForm.cardCode,
          }
          // 发送请求
          func(payForm.id, payForm.version, query)
            .then((res: any) => {
              modal.loading = false
              if (res.code === 200) {
                ElMessage({
                  type: 'success',
                  message: `${portEnum[modal.status].msg}成功！`,
                })
                modal.visible = false
                fn()
              }
            })
            .catch(() => {
              modal.loading = false
            })
        }
      })
    } else {
      modalFormRef.value.validate((state) => {
        if (state) {
          modal.loading = true
          const func =
            modal.status === 'edit'
              ? portEnum[modal.status].fn(modal.id, modalForm)
              : portEnum[modal.status].fn(modalForm)
          // 发送请求
          func
            .then((res: any) => {
              modal.loading = false
              ElMessage({
                type: 'success',
                message: `${portEnum[modal.status].msg}成功！`,
              })
              modal.visible = false
              fn()
            })
            .catch(() => {
              modal.loading = false
            })
        }
      })
    }
  },
})
const modalForm = reactive({
  payDate: '',
  payAmount: '',
  portSupplier: '',
  remarks: '',
  cardCode: '',
  portSupplierName: '',
})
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
 * @description: 新增缴费
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.status = 'add'
  modal.title = '新增缴费'
  Object.keys(modalForm).forEach((key) => {
    modalForm[key] = ''
  })
  modalForm.payDate = dayjs().format('YYYY-MM-DD')
}
/**
 * @description: 修改
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑缴费'
  modal.id = row.id
  Object.assign(modalForm, row)
}
/**
 * @description: 删除
 * @return {*}
 */
const handleDelete = (row) => {
  const id = row.id
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return payDelete(id, row.version)
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '删除失败!',
      })
    })
}

/**
 * @description: 审核
 * @return {*}
 */
const handleAudit = (row) => {
  const id = row.id
  ElMessageBox.confirm('确定审核此项?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return payStatus(id, row.version)
    })
    .then((res) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '审核成功!',
        })
        getTableList()
      }
    })
}

/**
 * @description: 付款
 * @return {*}
 */
const handlePay = (row) => {
  payForm.id = row.id
  payForm.version = row.version
  modal.visible = true
  modal.status = 'payment'
  modal.title = '编辑缴费'
}
const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}
const sizeChange = (size) => {
  listParams.size = size
  getTableList()
}

// 监听供应商获取供应商名称
watch(
  () => modalForm.portSupplier,
  (val) => {
    console.log('enumMap')
    const arr = enumMap.value as EnumType
    arr['post_supplier']?.forEach((e) => {
      if (e.code === Number(val)) {
        modalForm.portSupplierName = e.label
      }
    })
  },
)
getPortSupplierList()
getTableList()
getAccount()
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="isLoading"
      :show-toolbar="true"
      :show-export-all="true"
      :total="tableTotal"
      :current="listParams.current"
      :size="listParams.size"
      @current-change="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          class="search-form"
          :has-more="false"
          :has-add="true"
          add-perm-name="portPay:save"
          @add="handleAdd"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="缴费日期" width-percent="44%">
              <div
                :style="{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }"
              >
                <el-date-picker
                  v-model="searchParams.payDateStart"
                  type="date"
                  clearable
                  value-format="YYYY-MM-DD"
                  placeholder="开始日期"
                  style="width: 48%"
                />
                至
                <el-date-picker
                  v-model="searchParams.payDateEnd"
                  style="width: 50%"
                  type="date"
                  clearable
                  value-format="YYYY-MM-DD"
                  placeholder="结束日期"
                  class="w160"
                />
              </div>
            </QueryItem>
            <QueryItem label="审核状态" width-percent="23%">
              <el-select
                v-model="searchParams.checkStatus"
                placeholder="请选择"
                clearable
              >
                <el-option label="待审核" :value="2" />
                <el-option label="已审核" :value="3" />
              </el-select>
            </QueryItem>
            <QueryItem label="供应商" width-percent="23%">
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
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column prop="payCode" label="缴费编号" min-width="130" />
          <el-table-column prop="payDate" label="缴费日期" min-width="130" />
          <el-table-column label="金额(元)" align="right" width="110">
            <template #default="scope">
              {{ Number(scope.row.payAmount).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column
            prop="portSupplierName"
            label="供应商名称"
            min-width="130"
          />
          <el-table-column prop="createByName" label="缴费人" min-width="130" />

          <el-table-column label="审核状态" min-width="110">
            <template #header>
              <div class="pl10">审核状态</div>
            </template>
            <template #default="scope">
              <dot-status :status="scope.row.checkStatus">{{
                scope.row.checkStatusName
              }}</dot-status>
            </template>
          </el-table-column>
          <el-table-column
            prop="checkUserName"
            label="审核人"
            min-width="120"
          />
          <el-table-column
            prop="checkDeptName"
            label="审核人部门"
            min-width="150"
          />
          <el-table-column prop="payDate" label="审核日期" min-width="130" />
          <el-table-column label="付款状态" min-width="110">
            <template #header>
              <div class="pl10">付款状态</div>
            </template>
            <template #default="scope">
              <dot-status :status="scope.row.paymentStatus">{{
                scope.row.paymentStatusName
              }}</dot-status>
            </template>
          </el-table-column>
          <el-table-column
            prop="paymentUserName"
            label="付款人"
            min-width="120"
          />
          <el-table-column
            prop="paymentDate"
            label="付款日期"
            min-width="170"
          />
          <el-table-column label="备注" min-width="150">
            <template #default="{ row }">{{ row.remarks || '-' }}</template>
          </el-table-column>
          <el-table-column
            prop="name"
            align="left"
            label="操作"
            min-width="200"
            fixed="right"
          >
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-link
                  v-auth="[row.butPcPerm, PERM.edit]"
                  type="primary"
                  @click="handleEdit(row)"
                  >修改</el-link
                >
                <el-link
                  v-auth="[row.butPcPerm, PERM.delete]"
                  type="primary"
                  @click="handleDelete(row)"
                  >删除</el-link
                >
                <el-link
                  v-auth="[row.butPcPerm, PERM.flow_adopt]"
                  type="primary"
                  @click="handleAudit(row)"
                  >审核</el-link
                >
                <el-link
                  v-auth="[row.butPcPerm, PERM.pay]"
                  type="primary"
                  @click="handlePay(row)"
                  >付款</el-link
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 缴费 -->
    <el-dialog v-model="modal.visible" :title="modal.title" width="500px">
      <el-form
        v-if="modal.status === 'payment'"
        ref="modalPayFormRef"
        :model="payForm"
        :rules="payRules"
        label-width="96px"
      >
        <el-form-item label="缴费账户:" prop="cardCode">
          <el-select
            v-model="payForm.cardCode"
            filterable
            class="w150"
            placeholder=""
            clearable
          >
            <el-option
              v-for="(item, index) in account"
              :key="index"
              :label="item.bankMsg"
              :value="item.cardCode"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <!-- 新增/修改 -->
      <el-form
        v-else
        ref="modalFormRef"
        :model="modalForm"
        :rules="modal.rules"
        label-width="96px"
      >
        <el-form-item label="缴费日期:" prop="portName">
          {{ modalForm.payDate }}
        </el-form-item>
        <el-form-item label="金额(元):" prop="payAmount">
          <el-input v-model="modalForm.payAmount" placeholder=" " />
        </el-form-item>

        <el-form-item label="供应商:" prop="portSupplier">
          <el-select
            v-model="modalForm.portSupplier"
            class="w150"
            placeholder=" "
            clearable
          >
            <el-option
              v-for="item in enumMap['post_supplier']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="备注:" prop="remarks">
          <el-input
            v-model="modalForm.remarks"
            type="textarea"
            rows="4"
            resize="none"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="modal.cancel">取 消</el-button>
          <el-button
            type="primary"
            :loading="modal.loading"
            @click="modal.submit(getTableList)"
            >确 定</el-button
          >
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
// 搜索条件
.search-box {
  position: relative;
  padding-right: 80px;
  .add-btn {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 2;
  }
}
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
.el-form-item {
  .el-select {
    width: 100%;
  }
}
</style>

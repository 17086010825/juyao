<!--
 * @Description: 费用付款
 * @Version: 1.0
 * @Author: bowen
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 19:15:44
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'
import BtnGroupVue from './components/BtnGroup.vue'
import PageLayout from './components/PageLayout.vue'
import AddDrawerVue from './components/AddDrawer.vue'
import {
  costDeletaId,
  costVoucherId,
  costVoucherIdThe,
  deleteCost,
  updateList,
} from '@/api/cost'
import PayModalVue from './components/PayModal/index.vue'

const pageLayoutRef = ref(null)

const payModal = reactive({
  visible: false,
})

const drawerConfig = reactive({
  visible: false,
  status: 'add',
  data: new Map(),
})
const tableStatus = ref('show')
const tableRef = ref(null)

const { waitRemoveList } = useState()
const { data, tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
const { currentRoute } = useRouter()

const codeId = unref(currentRoute).query.id
const pageIndex: number = unref(currentRoute).query.index as any

/**
 * @description: 重置current 并请求
 * @return {*}
 */
const handleReset = () => {
  // listParams.current = 1
  getTableList()
}

/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  drawerConfig.visible = true
  drawerConfig.status = 'add'
  drawerConfig.data.clear()
}

/**
 * @description:新增一行
 * @return {*}
 */
const handleAddRow = () => {
  tableData.value.push({
    isEdit: true,
  })
}

/**
 * @description: 复制
 * @return {*}
 */
const handleCopy = () => {
  drawerConfig.visible = true
  drawerConfig.status = 'copy'

  nextTick(() => {
    for (const key in data.value) {
      if (Object.prototype.hasOwnProperty.call(data.value, key)) {
        const element = data.value[key]
        drawerConfig.data.set(key, element)
      }
    }
  })
}

/**
 * @description: 审核
 * @return {*}
 */
const handleCheck = () => {
  ElMessageBox.confirm('确定审核此数据吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      costVoucherId(data.value.id, data.value.version).then((res) => {
        if (res.code === 200) {
          ElMessage({
            type: 'success',
            message: '审核成功!',
          })
          handleReset()
        }
      })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消审核!',
      })
    })
}

/**
 * @description: 反审核
 * @return {*}
 */
const handleReverse = () => {
  ElMessageBox.confirm('确定反审核此数据吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      costVoucherIdThe(data.value.id, data.value.version).then((res) => {
        if (res.code === 200) {
          ElMessage({
            type: 'success',
            message: '反审核成功!',
          })
          handleReset()
        }
      })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消反审核!',
      })
    })
}

/**
 * @description:移除这一行
 * @return {*}
 */
const handleRemove = (index) => {
  // 添加想要移除的行到待移除列表
  waitRemoveList.value.push(tableData.value[index])
  // 列表展示删除这一行
  const element = tableData.value[index]
  deleteCost(element.id, element.version).then(() => {
    waitRemoveList.value.splice(index, 1)
  })
  getTableList()
}

/**
 * @description: 上一单
 * @return {*}
 */
const handlePrev = () => {
  if (listParams.current === 1) {
    return
  }
  listParams.current -= 1
  getTableList()
}

/**
 * @description: 下一单
 * @return {*}
 */
const handleNext = () => {
  if (listParams.current === tableTotal.value) {
    return
  }
  listParams.current += 1
  getTableList()
}

/**
 * @description: 保存
 * @return {*}
 */
const handleSave = () => {
  console.log(pageLayoutRef.value.form, data.value)
  const params = {
    detail: tableData.value,
    costVoucherType: 1,
    keepAccounts: '系统记账',
    payeeAccount: pageLayoutRef.value.form.payeeAccount,
    id: pageLayoutRef.value.form.id,
    payeeName: pageLayoutRef.value.form.payeeName,
    voucherCode: data.value.voucherCode,
    voucherCodePaper: pageLayoutRef.value.form.voucherCodePaper,
    voucherTime: data.value.voucherTime,
    version: data.value.version,
  }
  tableData.value.forEach((row) => {
    row.departmentId = row.deptIdList?.length
      ? row.deptIdList[row.deptIdList.length - 1]
      : ''
  })

  // 更新数据
  updateList(params).then((res) => {
    if (res.code === 200) {
      ElMessage({
        type: 'success',
        message: '保存成功',
      })

      tableStatus.value = 'show'
      getTableList()
    }
  })
}

/**
 * @description: 修改
 * @return {*}
 */
const handleEdit = () => {
  tableStatus.value = 'edit'
}

/**
 * @description: 取消
 * @return {*}
 */
const handleCancel = () => {
  tableStatus.value = 'show'
  waitRemoveList.value = []
  getTableList()
}

/**
 * @description: 删除
 * @return {*}
 */
const handleDelete = () => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return costDeletaId(data.value.id, data.value.version) //  方法
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        getTableList()
      } else {
        ElMessage({
          type: 'warning',
          message: '删除失败!',
        })
      }
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消删除!',
      })
    })
}
/**
 * @description: 付款
 * @return {*}
 */
const handlePay = () => {
  payModal.visible = true
}
if (pageIndex) {
  listParams.current = Number(pageIndex) + 1
}
getTableList()
</script>
<template>
  <div>
    <BtnGroupVue
      :current="listParams.current"
      :table-status="tableStatus"
      :check-status="Number(data?.checkStatus)"
      @add="handleAdd"
      @copy="handleCopy"
      @edit="handleEdit"
      @save="handleSave"
      @cancel="handleCancel"
      @delete="handleDelete"
    >
      <span
        v-if="
          Number(data?.checkStatus) !== 3 ||
          (Number(data?.checkStatus) === 3 && Number(data.paymentStatus) !== 2)
        "
        class="ml-20px"
      >
        <el-button
          v-auth="['costVouchers:check']"
          v-if="Number(data?.checkStatus) !== 3"
          type="primary"
          :disabled="tableStatus === 'edit'"
          @click="handleCheck"
          >审 核</el-button
        >
        <template
          v-if="
            Number(data?.checkStatus) === 3 && Number(data.paymentStatus) !== 2
          "
        >
          <el-button v-auth="['costVouchers:noCheck']" @click="handleReverse">
            反审核
          </el-button>
          <el-button
            v-auth="['costVouchers:pay']"
            type="primary"
            @click="handlePay"
            >付 款</el-button
          >
        </template>
      </span>
    </BtnGroupVue>

    <PageLayout
      ref="pageLayoutRef"
      :data="data"
      :is-edit="tableStatus === 'edit'"
    >
      <TableVue
        ref="tableRef"
        :data="tableData"
        :type="tableStatus"
        @handle-remove="handleRemove"
        @add-row="handleAddRow"
      />
    </PageLayout>
    <AddDrawerVue
      :visible="drawerConfig.visible"
      :status="drawerConfig.status"
      :data="drawerConfig.data"
      @close="
        () => {
          drawerConfig.visible = false
          getTableList()
        }
      "
      @after-submit="
        () => {
          drawerConfig.visible = false
          handleReset()
        }
      "
    />
    <div class="switch_btns">
      <el-button
        :disabled="listParams.current === 1 || tableStatus === 'edit'"
        @click="handlePrev"
        >上一单</el-button
      >
      <el-button
        :disabled="listParams.current === tableTotal || tableStatus === 'edit'"
        @click="handleNext"
        >下一单</el-button
      >
    </div>

    <PayModalVue
      :visible="payModal.visible"
      title="付款"
      :data="data"
      @close="payModal.visible = false"
      @after-modal-submit="
        () => {
          payModal.visible = false
          getTableList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped>
.switch_btns {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
}

.footer_toolbar {
  position: fixed;
  bottom: 0;
  background-color: #fff;
  width: 100%;
  height: 56px;
  padding: 12px;
  left: 0;
  display: flex;
  justify-content: flex-end;
  box-shadow: 0px -4px 8px -8px #000;
}
</style>

<!--
 * @Description: 主材/轻辅 物料审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 16:44:55
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-10-11 15:13:11
-->
<template>
  <div v-loading="loading" class="verify-container">
    <el-tabs v-model="search.type" type="border-card">
      <el-tab-pane label="主材" name="1" />
      <el-tab-pane label="轻辅" name="2" />
    </el-tabs>

    <TableBox
      :total="total"
      :size="search.size"
      :current="search.current"
      @current-change="pageChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="搜索类型" width-percent="50%">
              <MultipleSelect
                ref="multipleSelectRef"
                :form="search"
                :enums="searchEnum"
                @type-change="
                  (data) => {
                    search[data.key] = data.value
                  }
                "
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <div id="table-id" ref="tableRef">
          <el-table :data="tableData" :max-height="maxHeight">
            <el-table-column fixed label="序号" width="70" type="index" />
            <el-table-column fixed prop="code" min-width="140" label="编码" />
            <el-table-column fixed prop="name" label="名称" min-width="100" show-overflow-tooltip />
            <el-table-column prop="type" min-width="80" label="类型">
              <template #default="scope">
                {{ scope.row.type === 1 ? '主材' : '轻辅' }}
              </template>
            </el-table-column>
            <el-table-column prop="name" label="规格" min-width="80">
              <template #default="{ row }">
                {{ row.specification || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="name" label="图片" min-width="60">
              <template #default="{ row }">
                <div class="demo-image__preview">
                  <el-image
                    v-if="row.urlContent"
                    style="height: 32px"
                    :src="row.urlContent"
                    :preview-src-list="[row.urlContent]"
                    :lazy="true"
                  >
                    <template #error>
                      <div class="image-error" />
                    </template>
                  </el-image>
                  <div v-else>-</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="unit" label="单位" min-width="80" align="center" />
            <el-table-column prop="price" label="单价" min-width="80" align="right">
              <template #default="scope">
                {{ toFixedTwo(scope.row.price) }}
              </template>
            </el-table-column>
            <el-table-column prop="supplierName" label="供应商" min-width="100" />
            <el-table-column prop="brand" label="品牌" min-width="100" />
            <el-table-column prop="styleName" label="风格" min-width="100" />
            <el-table-column prop="phone" label="电话" min-width="120" />
            <el-table-column prop="site" label="地址" min-width="100" show-overflow-tooltip />
            <el-table-column prop="upTypeName" label="是否存在上楼费" min-width="130" />
            <el-table-column prop="upElevator" label="电梯费用" min-width="80" />
            <el-table-column prop="upStairs" label="楼梯费用" min-width="80" />
            <el-table-column prop="auditUserName" label="审核人" min-width="100" />
            <el-table-column fixed="right" label="审核状态" min-width="100">
              <template #default="{ row }">
                <DotStatus :options="{ 1: 'wait', 2: 'complete', 3: 'fail' }" :status="row.auditCondition">
                  {{ conditionFilter(row.auditCondition) }}
                </DotStatus>
              </template>
            </el-table-column>
            <el-table-column fixed="right" align="center" label="操作" min-width="140">
              <template #default="{ row }">
                <div class="hz-btn-text-box">
                  <el-link v-if="validateAuth(row.buttonType, 16)" type="primary" @click="onVerify(1, row)"
                    >审核</el-link
                  >
                  <el-link v-if="validateAuth(row.buttonType, 32)" type="danger" @click="onVerify(2, row)"
                    >驳回</el-link
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, toRefs, watch } from 'vue'
import { ElMessageBox } from 'element-plus'
import MultipleSelect from '@/views/adminMaterial/dialog/MultipleSelect.vue'
import * as api from '@/api/renovation'
import { isLoading as loading } from '@/utils/http'
import { successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { toFixedTwo } from '@/utils/utils'

const state = reactive({
  search: {
    name: '',
    brand: '',
    contacts: '',
    current: 1,
    size: 20,
    type: '1', // 1:主材,2:辅料
  },
  total: 0,
  tableData: [],
  searchEnum: {
    name: '名称',
    brand: '品牌',
    contacts: '联系人',
  },
})
const { search, total, tableData, searchEnum } = toRefs(state)
const multipleSelectRef = ref()
const onReset = () => {
  reset()
  multipleSelectRef.value?.clear()
}
watch(
  () => state.search.type,
  (val) => {
    if (val) {
      state.search = {
        name: '',
        brand: '',
        contacts: '',
        current: 1,
        size: 20,
        type: '1', // 1:主材,2:辅料
      }
      state.search.type = val
      getList()
    }
  }
)

async function getList() {
  const res: any = await api.getAuditMaterial(state.search)
  if (res.code === 200) {
    const { records = [], total = 0 } = res.data
    state.tableData = records
    state.total = total
  }
}
function onVerify(key, row) {
  const message = key === 1 ? '审核通过' : '驳回'
  ElMessageBox.confirm(`确定${message}该物料信息?`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      api.auditMaterial({ auditCondition: key, id: row.id }).then((res: any) => {
        if (res.code === 200) {
          successMessage('操作成功')
          getList()
        }
      })
    })
    .catch(() => ({}))
}
function onSearch() {
  getList()
}
function reset() {
  const activeTab = state.search.type
  state.search = {
    name: '',
    brand: '',
    contacts: '',
    current: 1,
    size: 20,
    type: '1', // 1:主材,2:辅料
  }
  state.search.type = activeTab
}

function pageChange(data) {
  state.search.current = data
  getList()
}
function sizeChange(data) {
  state.search.size = data
  getList()
}

function validateAuth(type, auth) {
  return getHexAuth(type, auth)
}

function conditionFilter(type) {
  const dict = {
    1: '审核中',
    2: '通过',
    3: '驳回',
  }
  return dict[type] || '-'
}

getList()
</script>

<style lang="scss" scoped>
:deep() {
  .table-box {
    .footer {
      padding-right: 20px;
      justify-content: flex-end;
      line-height: 24px;
    }
  }
  .image-error {
    width: 32px;
    height: 32px;
    background: url(~@/assets/url.png) center center;
  }
  .query-box {
    margin-top: 6px;
    margin-bottom: 0;
  }
}
</style>

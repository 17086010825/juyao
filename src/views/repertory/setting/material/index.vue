<template>
  <div v-loading="loading" class="material-container">
    <!-- 表格 -->
    <TableBox :pagination="false" :columns="columnList">
      <template #header>
        <!-- 检索 -->
        <QueryBox
          class="search-form"
          add-perm-name="inventoryGoods:save"
          :has-add="true"
          @search="onSearch"
          @reset="onReset"
          @add="openMaterialDialog('add')"
        >
          <template #show>
            <QueryItem label="物料代码">
              <el-input
                v-model="search.goodsCode"
                placeholder="请输入物料代码"
              />
            </QueryItem>
            <QueryItem label="物料名称">
              <el-input
                v-model="search.goodsAbbr"
                placeholder="请输入物料名称"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="物料组">
              <el-select
                v-model="search.goodsParentCode"
                placeholder="请输入物料组"
                style="width: 100%"
                @click="getMaterial"
              >
                <el-option
                  v-for="item in goodsAbbrOptions"
                  :key="item.goodsId"
                  :label="item.goodsName"
                  :value="item.goodsCode"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table
            class="hz-house-table"
            row-key="goodsId"
            :data="tableData"
            :max-height="maxHeight"
            :tree-props="{ children: 'child', hasChildren: 'hasChildren' }"
          >
            <el-table-column prop="goodsCode" label="物料代码" min-width="140">
              <template #default="scope">{{
                scope.row.goodsCode || '-'
              }}</template>
            </el-table-column>
            <el-table-column prop="goodsAbbr" label="物料名称" min-width="140">
              <template #default="scope">{{
                scope.row.goodsAbbr || '-'
              }}</template>
            </el-table-column>
            <el-table-column
              prop="goodsModelName"
              label="规格型号"
              min-width="160"
            >
              <template #default="scope">{{
                scope.row.goodsModelName || '-'
              }}</template>
            </el-table-column>
            <el-table-column prop="houseName" label="仓库名称 " min-width="140">
              <template #default="scope">{{
                scope.row.houseName || '-'
              }}</template>
            </el-table-column>
            <el-table-column
              prop="operation"
              label="操作"
              align="center"
              min-width="140"
              fixed="right"
            >
              <template #default="scope">
                <div class="btn-text-box">
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.list_detail]"
                    type="primary"
                    size="small"
                    @click="openMaterialDialog('see', scope.row)"
                    >查看</el-link
                  >
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.edit]"
                    type="primary"
                    size="small"
                    @click="openMaterialDialog('edit', scope.row)"
                    >修改</el-link
                  >
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.delete]"
                    type="primary"
                    size="small"
                    @click="onDelete(scope.row)"
                    >删除</el-link
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>

    <!-- 新增&修改&查看 物料 -->
    <MaterialDialog
      v-if="materialDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(materialDialog = false), getList()"
      @cancel="materialDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import MaterialDialog from '../../dialog/MaterialDialog.vue'
import { PERM } from '@/directives/permission/Perm'
import { deleteMateral, getMateralList, getMaterialSelect } from '@/api/product'

import { isLoading as loading } from '@/utils/http'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { useTableColumns } from '@/hook'
import useEnum from '@/hook/useEnum'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()
initEnum()
initTableColumns('inventory_goods')
const data = reactive({
  search: {
    current: 1,
    size: Number.MAX_SAFE_INTEGER,
    goodsCode: '',
    goodsAbbr: '',
    goodsParentCode: '',
  },
  tableData: [],
  goodsAbbrOptions: [],
  materialDialog: false,
  dialogType: '',
  dialogData: {},
})

const {
  search,
  tableData,
  goodsAbbrOptions,
  materialDialog,
  dialogType,
  dialogData,
} = toRefs(data)

onMounted(() => {
  getList()
  getMaterial()
})

async function getList() {
  const res = await getMateralList(data.search)
  data.tableData = res.data || []
}
getMaterialSelect().then((res) => {
  data.goodsAbbrOptions = res.data || []
})
function getMaterial() {
  //
}

function openMaterialDialog(type, row = {}) {
  data.dialogType = type
  data.dialogData = row
  data.materialDialog = true
}

function onDelete(row) {
  ElMessageBox.confirm('是否确定删除此数据？', '提示', {
    confirmButtonText: '确定',

    type: 'warning',
  })
    .then(async () => {
      const res = await deleteMateral(row.goodsId, row.version)
      successMessage('删除成功!')
      getList()
    })
    .catch(() => ({}))
}

function onSearch() {
  getList()
}

function onReset() {
  data.search = {
    current: 1,
    size: Number.MAX_SAFE_INTEGER,
    goodsCode: '',
    goodsAbbr: '',
    goodsParentCode: '',
  }
}
</script>

<style lang="scss" scoped>
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    border-right: 1px solid #eef0f5;
    line-height: 12px;

    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>

<template>
  <div v-loading="loading" class="warehouse-container">
    <!-- 表格 -->
    <TableBox
      :column-list="columnList"
      header-class="hz-flex-row-between"
      :has-footer="false"
    >
      <template #header>
        <QueryBox
          class="search-form"
          :has-more="false"
          add-perm-name="inventoryStorehouse:save"
          :has-add="true"
          @search="onSearch"
          @reset="onReset"
          @add="onAdd"
        >
          <template #show>
            <QueryItem label="仓库代码">
              <!--            v-interage-->
              <el-input
                v-model="search.houseCode"
                placeholder="请输入仓库代码"
              />
            </QueryItem>
            <QueryItem label="仓库名称">
              <!--            v-interage-->
              <el-input
                v-model="search.houseName"
                placeholder="请输入仓库名称"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table
            class="hz-house-table"
            :data="tableData"
            :max-height="maxHeight"
          >
            <el-table-column
              prop="houseCode"
              label="仓库代码"
              min-width="120"
            />
            <el-table-column
              prop="houseName"
              label="仓库名称"
              min-width="140"
            />
            <el-table-column prop="houseType" label="仓库类型" min-width="140">
              <template #default="scope">
                {{
                  enumMap['pdos_storehouse_type']?.find(
                    (e) => e.code === scope.row.houseType,
                  )?.label || '-'
                }}
              </template>
            </el-table-column>
            <el-table-column
              prop="checkDefault"
              label="是否默认仓库"
              min-width="100"
            >
              <template #default="scope">
                <DotStatus
                  :options="{ 1: 'complete', 2: 'fail' }"
                  :status="scope.row.checkDefault"
                >
                  {{ scope.row.checkDefault === 1 ? '是' : '否' }}
                </DotStatus>
              </template>
            </el-table-column>
            <el-table-column
              prop="houseAddress"
              label="仓库地址"
              min-width="160"
              show-overflow-tooltip
            />
            <el-table-column
              label="操作"
              align="center"
              min-width="170"
              fixed="right"
            >
              <template #default="scope">
                <div class="btn-text-box">
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.edit]"
                    type="primary"
                    size="small"
                    @click="onEdit(scope.row)"
                    >修改</el-link
                  >
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.delete]"
                    type="primary"
                    size="small"
                    @click="onDel(scope.row)"
                    >删除</el-link
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>

    <!-- 新增&&修改仓库 -->
    <WarehouseDialog
      v-if="warehouseDialog"
      :type="dialogType"
      :data="dialogData"
      @cancel="warehouseDialog = false"
      @determine=";(warehouseDialog = false), getList()"
    />
  </div>
</template>

<script lang="ts" setup>
import { ElMessageBox } from 'element-plus'
import { successMessage } from '../../../../utils/message'
import WarehouseDialog from '../../dialog/WarehouseDialog.vue'
import { isLoading as loading } from '@/utils/http'
import { deleteHouse, storeHouse, storeList } from '@/api/product'
import useEnum from '@/hook/useEnum'
import { useTableColumns } from '@/hook'
const { columnList, initTableColumns } = useTableColumns()

const { initEnum, enumMap } = useEnum()
initTableColumns('inventory_storehouse')
initEnum()
const PERM = inject('PERM')
const data = reactive({
  search: {
    current: 1,
    size: 20,
    houseCode: '',
    houseName: '',
    houseUserName: '',
    housePhone: '',
    houseAddress: '',
  },
  warehouseDialog: false,
  dialogType: '',
  dialogData: {},
  tableData: [],
  warehouseEnum: {}, // 仓库类型
})
const {
  search,
  warehouseDialog,
  dialogType,
  dialogData,
  tableData,
  warehouseEnum,
} = toRefs(data)

onMounted(() => {
  getList()
})

async function getList() {
  const res = await storeList(data.search)
  data.tableData = res.data || []
}

function onSearch() {
  data.search.current = 1
  getList()
}

function onReset() {
  data.search = {
    current: 1,
    size: 20,
    houseCode: '',
    houseName: '',
    houseUserName: '',
    housePhone: '',
    houseAddress: '',
  }
}

function onAdd() {
  data.dialogType = 'add'
  data.warehouseDialog = true
}

function onDel(row) {
  ElMessageBox.confirm('是否确定删除此数据？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      deleteHouse(row.id, row.version).then((res) => {
        successMessage('删除成功!')
        getList()
      })
    })
    .catch(() => ({}))
}

function onEdit(row) {
  data.dialogType = 'edit'
  data.dialogData = row
  data.warehouseDialog = true
}
</script>

<style lang="scss" scoped>
.search-box {
  background: #f7f8fa;
  width: 100%;
  margin-top: 22px;
  .item {
    display: flex;
    justify-content: space-around;
    align-items: center;
    .elSpan {
      width: 200px;
    }
    .name {
      font-size: 14px;
      display: inline-block;
      color: #1f2329;
    }
  }
}
.tableRef {
  margin-top: 32px;
}
.w304 {
  width: 304px !important;
  border-radius: 10px;
}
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

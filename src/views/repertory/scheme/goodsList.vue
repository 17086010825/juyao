<!--
 * @Description: 盘点（方案列表）
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-28 14:01:22
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-30 16:05:52
-->
<template>
  <div class="goodslist-container">
    <div class="hz-flex-row-between header-card">
      <div class="flex-left">
        <!-- makeStatus 1:未启动, 2:已启动, 3:待编制 4:已编制, 5:已完成 -->
        <el-button type="primary" :disabled="canSave" @click="onSave">保 存</el-button>
        <el-button type="primary" :disabled="!canSave" @click="canSave = false">修 改</el-button>
        <el-button type="danger" :disabled="false" :loading="compileLoading" @click="onCompile">编制</el-button>
        <AllBtn
          button-name="导出"
          file-name="物料盘点表"
          button-type="primary"
          type="goodsCheckedExport"
          :search="{ schemeId: schemeId }"
        />
      </div>
      <div class="flex-right">方案名称：{{ baseData.schemeName || '-' }}</div>
    </div>
    <!-- 表格 -->
    <TableBox :height="maxHeight" header-class="hz-flex-row-between">
      <div ref="tableRef">
        <el-table class="hz-house-table" :data="tableData" :max-height="maxHeight">
          <el-table-column prop="goodsCode" label="物料代码" min-width="120" />
          <el-table-column prop="goodsAbbr" label="物料名称" min-width="120" />
          <el-table-column prop="goodsModel" label="规格型号" min-width="100" />
          <el-table-column prop="houseName" label="仓库名称" min-width="120" />
          <el-table-column prop="goodsUnitName" label="单位" min-width="80" />
          <el-table-column prop="accountNumber" label="账存数量" min-width="80" header-align="center" align="right" />
          <el-table-column prop="makeNumber" label="盘点数量" min-width="140" align="right">
            <template #default="scope">
              <template v-if="canSave">{{ scope.row.makeNumber }}</template>
              <template v-else>
                <el-input v-model="scope.row.makeNumber" v-number="2" placeholder="请输入" />
              </template>
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="备注" min-width="140" align="right" />
        </el-table>
      </div>
    </TableBox>

    <!-- 追加物料 -->
    <!--    <SchemeGoodsDialog-->
    <!--      v-if="addGoodsDialog"-->
    <!--      :data="dialogData"-->
    <!--      :base-info="baseData"-->
    <!--      :goods-ids="goodsIds"-->
    <!--      :scheme-id="schemeId"-->
    <!--      @cancel="addGoodsDialog = false"-->
    <!--      @determine=";(addGoodsDialog = false), getList()"-->
    <!--    />-->
  </div>
</template>

<script lang="ts" setup>
// import SchemeGoodsDialog from '@/views/office/product/components/dialog/SchemeGoodsDialog.vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/inAndOutManagement'
import useLocation from '@/hook/useLocation'

const data = reactive({
  canSave: true,
  loading: false,
  saveLoading: false,
  addLoading: false,
  compileLoading: false,
  addGoodsDialog: false,
  baseData: {},
  goodsIds: [], // 已存在的物料Id
  tableData: [],
  checkedRow: null,
  maxHeight: null,
  dialogData: [],
  schemeId: '',
  id: '',
  version: '',
})
const {
  canSave,
  loading,
  saveLoading,
  addLoading,
  compileLoading,
  addGoodsDialog,
  baseData,
  goodsIds,
  tableData,
  checkedRow,
  maxHeight,
  dialogData,
  schemeId,
  id,
  version,
} = toRefs(data)

const router = useRouter()
async function getList() {
  const res = await api.getDetailsByShemeId({ id: data.schemeId })
  data.tableData = res.data.detail || []
  // 计算当前已存在的物料,防止追加物料重复
  data.goodsIds = (res.data.detail || []).map((v) => v.goodsId)
  data.baseData = res.data || {}
}
function onSave() {
  data.saveLoading = true
  const schemeDetails = data.tableData.map((item) => ({
    id: item.id,
    accountNumber: item.accountNumber,
    makeNumber: item.makeNumber,
    remark: item.remark,
  }))
  api
    .saveMake({ detail: tableData.value }, data.baseData.id, data.baseData.version)
    .then((res) => {
      if (res.code === 200) {
        data.canSave = true
        showSuccess()
        getList()
      }
    })
    .catch(() => ({}))
}
function onDelete() {
  ElMessageBox.confirm('您确认要移除物料吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const ids = data.checkedRow.map((v) => v.id)
      const res = await api.deleteGoodsFromScheme(ids)
      showSuccess()
      getList()
    })
    .catch(() => ({}))
}
function onCompile() {
  ElMessageBox.confirm('是否开始编制?', '提示', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  })
    .then(async () => {
      const res = await api.createMake({ schemeId: data.schemeId })
      ElMessage.success('操作成功')
      getList()
    })
    .catch(() => ({}))
}
function showSuccess() {
  ElMessage.success('操作成功')
}
const onCreated = () => {
  data.schemeId = useLocation().params.schemeId
  getList()
}
onCreated()
</script>

<style lang="scss" scoped>
.goodslist-container {
  .header-card {
    padding: 10px;
    background: #ffffff;
    margin-bottom: 8px;
  }
}
:deep() .current-row {
  background: rgba(51, 112, 255, 0.08);
  border: 1px solid #baccf5;
}
.el-icon-check {
  color: #fff;
  background: #67c23a;
}

:deep() .hz-house-table {
  .el-table__footer-wrapper {
    margin-top: 0;
    tbody td {
      background: rgba(51, 112, 255, 0.08);
      border-top: 1px solid #5c8dff;
      border-bottom: 1px solid #5c8dff;
      font-weight: 600;
      z-index: 1;
      .cell {
        color: #3370ff;
      }
    }
  }
  .el-table__body tr:hover > td {
    background-color: #d7deef;
  }
}
</style>

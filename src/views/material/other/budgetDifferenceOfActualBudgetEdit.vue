<template>
  <div>
    <TitleBar class="">
      <template #title>编辑</template>
      <template #right>
        <div>
          <el-button type="primary" @click="onClick">保 存</el-button>
          <el-button type="" @click.once="onReturn">返 回</el-button>
        </div>
      </template>
    </TitleBar>
    <div class="tableRef">
      <el-table :data="tableData" class="hz-house-table" border>
        <el-table-column type="expand">
          <template #default="{ row }">
            <div class="grid">
              <div class="grid-item">
                <div>系统分析差预算原因:</div>
                {{ row.AAAA }}
              </div>
              <div class="grid-item">
                <div>监理分析差预算原因:</div>
                {{ row.AAAA }}
              </div>
              <div class="grid-item">
                <div>预算员分析差预算原因:</div>
                <el-input v-model="row.AAAA" placeholder="请输入" />
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column width="70" type="index" label="序号" />
        <el-table-column min-width="100" prop="AAAA" label="编码" />
        <el-table-column min-width="100" prop="AAAA" label="名称" />
        <el-table-column min-width="100" prop="" label="供应商">
          <template #default="{ row }">
            {{ row.supplierName || '-' }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="预算量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="提料总量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="收料总量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="退料总量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="调出总量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="调入总量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="合计用料量" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="100" prop="AAAA" label="预算金额" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="130" prop="AAAA" label="实际花费" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
        <el-table-column min-width="130" prop="AAAA" label="实际金额差异" align="right">
          <template #default="{ row }">
            {{ toFixedTwo(row.AAAA) }}
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
const props = defineProps({
  pageType: {
    type: Number,
    default: 1,
  },
})

const router = useRouter()
const data = reactive({
  tableData: [{ AAAA: 'test' }, { AAAA: 'test' }, { AAAA: 'test' }],
})
const tableData = toRef(data, 'tableData')

function onReturn() {
  router.back()
}

function onClick() {
  console.log('eventClick')
}
</script>

<style lang="scss" scoped>
:deep() .el-table__expanded-cell {
  padding: 0 !important;
}
:deep() .el-input__inner {
  border: none !important;
  background-color: transparent !important;
  padding: 0 !important;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  color: #1f2329;
  font-size: 14px;
  .grid-item {
    padding: 10px;
    border: 1px solid #dbdee9;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
  }
}
</style>

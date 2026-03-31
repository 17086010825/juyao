<!--
 * @Description: 套餐价格配置审核列表
 * @Version: 1.0
 * @Autor: 吴东宇
 * @Date: 2021-10-15 08:12:33
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-10-11 15:13:52
-->
<template>
  <div>
    <TableBox
      :total="total"
      :size="listQuery.size"
      :current="listQuery.current"
      :has-header="false"
      :height="maxHeight"
      @current-change="pageChange"
      @size-change="sizeChange"
      @ready="(h) => (maxHeight = h - 80)"
    >
      <template #header>
        <QueryBox :has-reset="false" :has-more="false" :has-search="false" />
      </template>
      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table :data="tableData" :total="total" border :max-height="maxHeight">
            <el-table-column label="内容预览" prop="preview" min-width="100">
              <template #default="{ row }">
                <el-link v-show="getShowBtn(row, 1)" type="primary" style="margin: 0 6px" @click="seeData(row)">
                  查看
                </el-link>
              </template>
            </el-table-column>
            <el-table-column label="开始时间" prop="startTime" min-width="150">
              <template #default="{ row }">
                <div v-if="row.startTime">
                  {{ dayjs(String(row.startTime), 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:mm:ss') }}
                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <el-table-column label="结束时间" prop="endTime" min-width="150">
              <template #default="{ row }">
                <div v-if="row.endTime">
                  {{ dayjs(String(row.endTime), 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:mm:ss') }}
                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <el-table-column label="提交人员" prop="submitUserName" min-width="100" />
            <el-table-column label="审核人员" prop="auditUserName" min-width="100" />
            <el-table-column label="状态" prop="typeName" min-width="100">
              <template #default="{ row }">
                {{ row.typeName }}
              </template>
            </el-table-column>

            <el-table-column label="操作" min-width="200" fixed="right" align="right">
              <template #default="{ row }">
                <el-link v-show="getShowBtn(row, 16)" type="success" style="margin: 0 6px" @click="checkData(1, row)"
                  >通过
                </el-link>
                <el-link v-show="getShowBtn(row, 32)" type="warning" style="margin: 0 6px" @click="checkData(2, row)"
                  >驳回
                </el-link>
                <el-link v-show="getShowBtn(row, 64)" type="warning" style="margin: 0 6px" @click="checkData(3, row)"
                  >反审
                </el-link>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>
    <!--  查看详情  -->
    <el-dialog v-model="showEditDialog" width="60%" :show-close="false">
      <el-table :data="editTableData" border>
        <el-table-column prop="area" min-width="350" label="面积区间">
          <template #default="{ row }">
            <div style="display: flex; align-items: center">
              <div>
                <el-select :value="row.startType">
                  <el-option :value="1" label=">">&gt;</el-option>
                  <el-option :value="2" label=">=">&gt;=</el-option>
                </el-select>
              </div>
              <el-input :value="row.startArea" type="number" :min="0">
                <template #append>㎡</template>
              </el-input>
              <div style="margin: 0 10px">-</div>
              <div>
                <el-select :value="row.endType">
                  <el-option :value="3" label="<">&lt;</el-option>
                  <el-option :value="4" label="<=">&lt;=</el-option>
                  <el-option :value="5" label="∞">∞</el-option>
                </el-select>
              </div>
              <el-input :value="row.endArea" type="number">
                <template #append>㎡</template>
              </el-input>
            </div>
          </template>
        </el-table-column>
        <el-table-column min-width="120" prop="setmealPrice" label="套餐金额">
          <template #default="{ row }">
            <el-input :value="row.setmealPrice" type="number">
              <template #append>元</template>
            </el-input>
          </template>
        </el-table-column>
        <el-table-column min-width="120" prop="costPrice" label="成本金额">
          <template #default="{ row }">
            <el-input :value="row.costPrice" type="number">
              <template #append>元</template>
            </el-input>
          </template>
        </el-table-column>
        <el-table-column min-width="120" prop="profitPrice" align="center" label="利润金额">
          <template #default="{ row }">
            <div style="height: 32px; line-height: 32px">{{ row.profitPrice }}元</div>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="200">
          <template #default="{ row }">
            <el-input :value="row.remark" />
          </template>
        </el-table-column>
      </el-table>
      <footer style="display: flex; justify-content: flex-end; margin-top: 30px">
        <el-button type="primary" @click="closeDialog">关闭</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ElMessageBox } from 'element-plus'
import { computed, reactive, ref, toRefs, watch } from 'vue'
import dayjs from 'dayjs'

import * as api from '@/api/renovation'
import { successMessage } from '@/utils/message'

const state = reactive({
  tableData: [],
  total: 0,
  listQuery: {
    current: 1,
    size: 20,
  },
  showEditDialog: false,
  editTableData: [],
})

const { tableData, total, listQuery, showEditDialog, editTableData } = toRefs(state)

function pageChange(data) {
  state.listQuery.current = data
  getList()
}
function sizeChange(data) {
  state.listQuery.size = data
  getList()
}

function getList() {
  const listQuery = { ...state.listQuery }
  api.auditList(listQuery).then((res: any) => {
    if (res.code == 200) {
      state.tableData = res.data.records
      state.total = res.data.total
    }
  })
}
function closeDialog() {
  state.showEditDialog = false
}
// function deleteData(row) {
//   api.delDecorationSetmealDetail({ id: row.id }).then((res: any) => {
//     if (res.code === 200) {
//       this.getList()
//       return this.$message({
//         type: 'success',
//         message: '删除成功',
//       })
//     }
//     this.$message({
//       type: 'warning',
//       message: res.message,
//     })
//   })
// }
/**
 * 是否展示操作按钮
 */
function getShowBtn({ type: w }, number) {
  // const limits = [1, 2, 4, 8, 16, 32, 64, 128]//1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核
  const list = []
  for (let i = 1; ; i++) {
    const x = w >> i
    const y = x << i
    if (w !== y) {
      list.push(w - y)
      w = y
    }
    if (y === 0) {
      break
    }
  }
  return list.includes(number)
}
/**
 * @描述 审核
 * @param type {Number} 1通过 2 驳回 3 反审核
 * @param row {Object} 该行数据
 */
function checkData(type, row) {
  ElMessageBox.confirm('是否执行该操作', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
  })
    .then((res) => {
      api.auditSave({ state: type, id: row.id }).then((res) => {
        getList()
        successMessage('操作成功')
      })
    })
    .catch(() => ({}))
}
/**
 * @描述 查看详情 (回显)
 */
function seeData({ id }) {
  state.showEditDialog = true
  api.getContentByMainId({ id }).then((res: any) => {
    if (res.code === 200) {
      state.editTableData = res.data
    }
  })
}
getList()
</script>

<style lang="scss" scoped>
.dialogFooter {
  margin-top: 30px;
  display: flex;
  justify-content: flex-end;
}
.editTableColumn {
  background-color: red;
}
</style>

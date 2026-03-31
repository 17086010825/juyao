<!--
 * @Description: 套餐价格配置列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-08 09:12:48
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-10-11 15:13:27
-->
<template>
  <div v-loading="loading" element-loading-text="拼命加载中" element-loading-spinner="el-icon-loading">
    <TableBox
      :total="total"
      :size="listQuery.size"
      :current="listQuery.current"
      @current-change="pageChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-search="false" :has-more="false" :has-reset="false">
          <template #addBtn>
            <el-button type="success" @click="addClick">新增</el-button>
          </template>
        </QueryBox></template
      >
      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table :max-height="maxHeight" :data="tableData" :total="total" border :row-style="rowStyle">
            <el-table-column label="内容预览" prop="preview" min-width="100">
              <template #default="{ row }">
                <el-link
                  v-show="getShowBtn(row, 1)"
                  :ref="`seeRef${row.id}`"
                  type="primary"
                  style="margin: 0 6px"
                  @click="seeData(row)"
                >
                  查看
                </el-link>
              </template>
            </el-table-column>
            <el-table-column label="开始时间" prop="startTime" min-width="150">
              <template #default="{ row }">
                {{ timeFilter(row.startTime) }}
                {{ row.startTime ? '' : '-' }}
              </template>
            </el-table-column>
            <el-table-column label="结束时间" prop="	endTime" min-width="150">
              <template #default="{ row }">
                {{ timeFilter(row.endTime) }}
                {{ row.endTime ? '' : '-' }}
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
                <div @click="currentRow = row">
                  <el-link
                    v-show="getShowBtn(row, 2)"
                    type="primary"
                    style="margin: 0 6px"
                    @click="showCommitDialog = true"
                    >提交
                  </el-link>
                  <el-link v-show="getShowBtn(row, 4)" type="danger" style="margin: 0 6px" @click="deleteData(row)"
                    >删除
                  </el-link>
                  <el-link v-show="getShowBtn(row, 8)" type="primary" style="margin: 0 6px" @click="closeData(row)"
                    >关闭
                  </el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>

    <!--  新增  -->
    <el-dialog v-model="showAddDialog" width="60%" :before-close="closeDialog">
      <el-table :data="addTableData" border>
        <el-table-column prop="area" min-width="350" label="面积区间">
          <template #default="{ row }">
            <el-form :model="row" style="display: flex; align-items: center">
              <div>
                <el-select v-model="row.startType" disabled>
                  <el-option :value="1" label=">">&gt;</el-option>
                  <el-option :value="2" label=">=">&gt;=</el-option>
                </el-select>
              </div>
              <el-input v-model="row.startArea" disabled>
                <template #append>
                  <div>㎡</div>
                </template>
              </el-input>
              <div style="margin: 0 10px">-</div>
              <div>
                <el-select
                  v-model="row.endType"
                  :disabled="!(addTableData.length === addTableData.findIndex((ele) => ele === row) + 1)"
                >
                  <el-option :value="3" label="<">&lt;</el-option>
                  <el-option :value="4" label="<=">&lt;=</el-option>
                  <el-option :value="5" label="∞">∞</el-option>
                </el-select>
              </div>

              <!-- v-interage="4" -->
              <el-input
                v-model="row.endArea"
                :rules="[{ message: 'haha', required: true, trigger: 'blur' }]"
                :disabled="
                  !(addTableData.length === addTableData.findIndex((ele) => ele === row) + 1) || row.endType === 5
                "
              >
                <template #append>㎡</template>
              </el-input>
            </el-form>
          </template>
        </el-table-column>
        <el-table-column min-width="120" prop="setmealPrice" label="套餐金额">
          <template #default="{ row }">
            <el-input
              v-model="row.setmealPrice"
              type="number"
              :disabled="!(addTableData.length === addTableData.findIndex((ele) => ele === row) + 1)"
              @input="addInputChange(row, 'setmealPrice')"
            >
              <template #append>元</template>
            </el-input>
          </template>
        </el-table-column>
        <el-table-column min-width="120" prop="costPrice" label="成本金额">
          <template #default="{ row }">
            <el-input
              v-model="row.costPrice"
              type="number"
              :disabled="!(addTableData.length === addTableData.findIndex((ele) => ele === row) + 1)"
              @input="addInputChange(row, 'costPrice')"
            >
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
            <el-input
              v-model="row.remark"
              :disabled="!(addTableData.length === addTableData.findIndex((ele) => ele === row) + 1)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="right" class-name="editTableColumn" min-width="150">
          <template #default="{ row }">
            <el-link
              v-show="addTableData.length === addTableData.findIndex((ele) => ele === row) + 1"
              type="primary"
              style="margin: 0 10px; height: 30px"
              :disabled="row.endType === 5"
              @click="addConfig(row)"
              >添加
            </el-link>
            <el-link
              v-show="addTableData.length === addTableData.findIndex((ele) => ele === row) + 1"
              type="primary"
              style="margin: 0 10px"
              @click="deleteConfig"
              >删除
            </el-link>
          </template>
        </el-table-column>
      </el-table>
      <footer class="dialogFooter">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="addConfigCommit">确定</el-button>
      </footer>
    </el-dialog>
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
            <el-input :value="row.setmealPrice" type="number" @input="addInputChange(row, 'setmealPrice')">
              <template #append>元</template>
            </el-input>
          </template>
        </el-table-column>
        <el-table-column min-width="120" prop="costPrice" label="成本金额">
          <template #default="{ row }">
            <el-input :value="row.costPrice" type="number" @input="addInputChange(row, 'costPrice')">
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
    <!--  提交  -->
    <el-dialog v-model="showCommitDialog" :before-close="closeDialog">
      <el-form ref="commitFormRef" :model="commitForm" :rules="commitRules">
        <el-form-item prop="userId" label="审核人">
          <el-select v-model="commitForm.userId" style="width: 100%">
            <el-option v-for="item in userJobRoles" :key="item.userId" :label="item.userName" :value="item.userId" />
          </el-select>
        </el-form-item>
      </el-form>
      <footer style="display: flex; justify-content: flex-end; margin-top: 30px">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="submitSave">确认</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { computed, getCurrentInstance, nextTick, onMounted, reactive, ref, toRefs, watch } from 'vue'
import { errorMessage, successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'

import * as api from '@/api/renovation'
import { ElMessageBox } from 'element-plus'

const state = reactive({
  tableData: [],
  total: 0,
  listQuery: {
    current: 1,
    size: 20,
  },
  showAddDialog: false, // 新增弹框
  showEditDialog: false, // 查看/编辑弹窗
  editTableData: [], // 编辑表格
  addTableData: [
    {
      startArea: 0, // 起始面积
      endArea: 0, // 结束面积
      startType: 2, // 起始符号
      endType: 3, // 结束符号
      setmealPrice: 0, //	套餐金额
      costPrice: 0, // 成本金额
      profitPrice: 0, //	利润金额
      remark: null, //	备注
    },
  ], // 新增弹窗表格
  userJobRoles: [], // 工程总监
  showCommitDialog: false, // 提交弹窗
  currentRow: null, // 当前行
  commitForm: {
    auditUserId: null,
    auditUserName: null,
    id: null,
  } as any, // 提交表单
  commitRules: {
    userId: [
      {
        trigger: 'blur',
        required: 'true',
        message: '请选择审核人',
      },
    ],
    auditUserName: null,
    id: null,
  } as any, // 提交表单校验规则
  seeTableData: [], // 详情表单
})

const commitFormRef = ref()

const {
  tableData,
  total,
  listQuery,
  showAddDialog,
  showEditDialog,
  editTableData,
  addTableData,
  userJobRoles,
  showCommitDialog,
  currentRow,
  commitForm,
  commitRules,
  seeTableData,
} = toRefs(state)

watch(
  () => state.currentRow,
  (val) => {
    if (val && val.id) {
      state.commitForm.id = val.id
    }
  }
)

/**
 * @描述 审核通过行样式
 * @param row
 * @returns {{'background-color': string}}
 */
function rowStyle({ row }) {
  let style = {}
  if (row.typeName === '审核通过') {
    style = { 'background-color': '#FFCC66' }
  }
  return style
}
async function getList() {
  const listQuery = { ...state.listQuery }
  const res: any = await api.editList(listQuery)
  if (res.code === 200) {
    state.tableData = res.data.records
    state.total = res.data.total
  }
  return res
}

/**
 * @描述 点击弹出新增弹窗
 */
async function addClick() {
  try {
    const res = await api.addVerify()
    if (res['code'] === 200) {
      state.showAddDialog = true
    }
  } catch {}
}
/**
 * @描述 添加一行套餐配置
 * @param {Object} row 当前行数据
 */
function addConfig(row) {
  const index = state.addTableData.indexOf(row)
  const { flag, message } = addConfigReg(index, row)
  if (flag) {
    addConfigSure(index, row)
  } else {
    errorMessage(message)
  }
}
/**
 * @描述 添加一行套餐配置前校验是否可以添加
 */
function addConfigReg(index, row) {
  let flag = true
  let message

  // 当前行是第一行
  if (index === 0) {
    // 无需操作
  }
  // 区域面积差值
  const areaNum = row.endArea - row.startArea
  if (areaNum < 0) {
    flag = false
    message = '请检查最后一行面积区间范围是否填写正确'
  } else if (areaNum === 0) {
    flag = false
    message = '请检查最后一行面积区间范围是否填写正确'
  }
  if (row.setmealPrice - row.costPrice <= 0) {
    flag = false
    message = '利润不能小于0'
  }
  return {
    flag,
    message,
  }
}
/**
 * @描述 添加一行套餐配置
 */
function addConfigSure(index, row) {
  const startArea = Number(row.endArea)
  const startType = row.endType === 3 ? 2 : 1

  const data = {
    startArea, // 起始面积
    endArea: 0, // 结束面积
    startType, // 起始符号
    endType: 3, // 结束符号
    setmealPrice: 0, //	套餐金额
    costPrice: 0, // 成本金额
    profitPrice: 0, //	利润金额
    remark: null, //	备注
  }
  state.addTableData.push(data)
}
/**
 * 提交新增表单
 */
function addConfigCommit() {
  // 判断最后符号是否为无穷大
  if (state.addTableData[state.addTableData.length - 1].endType !== 5) {
    return errorMessage('面积区间最后一条数据最大值必须选择∞')
  }
  state.addTableData[state.addTableData.length - 1].endArea = null
  api.addDecorationSetmealDetail(state.addTableData).then((res: any) => {
    if (res.code == 200) {
      state.showAddDialog = false
      getList()
      successMessage('添加成功')
    } else {
      errorMessage(res.message)
    }
  })
}
/**
 * @描述 新增弹窗 金额变化
 * @param row
 * @param column 对应金额
 */
function addInputChange(row, column) {
  const profitPrice = row.setmealPrice - row.costPrice
  row[column] = Number(row[column])
  row.profitPrice = profitPrice
}
/**
 * @描述 删除当前行套餐配置
 */
function deleteConfig() {
  if (state.addTableData.length <= 1) {
    return errorMessage('请保留一行')
  }

  state.addTableData.pop()
}
/**
 * @描述 关闭添加弹窗
 */

function closeDialog() {
  state.showAddDialog = false
  state.showEditDialog = false
  state.showCommitDialog = false
  state.addTableData = [
    {
      startArea: 0, // 起始面积
      endArea: 0, // 结束面积
      startType: 2, // 起始符号
      endType: 3, // 结束符号
      setmealPrice: 0, //	套餐金额
      costPrice: 0, // 成本金额
      profitPrice: 0, //	利润金额
      remark: null, //	备注
    },
  ] // 新增弹窗表格
  state.seeTableData = []
  state.commitForm = {
    auditUserId: null,
    auditUserName: null,
    id: null,
  }
}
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
 * @描述 逻辑删除数据
 * @param row {Object}
 */
function deleteData(row) {
  ElMessageBox.confirm('是否删除该数据', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
    .then((res) => {
      api.delDecorationSetmealDetail({ id: row.id }).then((res: any) => {
        if (res.code === 200) {
          getList()
          return successMessage('删除成功')
        }
        errorMessage(res.message)
      })
    })
    .catch(() => ({}))
}
/**
 * @描述 提交
 */
function submitSave() {
  commitFormRef.value.validate(async (v) => {
    if (v) {
      const listQuery = {
        id: state.commitForm.id,
        auditUserId: state.commitForm.userId,
        auditUserName: state.userJobRoles.find((ele) => ele.userId === state.commitForm.userId).userName,
      }
      const res: any = await api.submitSave(listQuery)
      if (res.code === 200) {
        closeDialog()
        successMessage('提交成功')
        getList()
      }
    }
  })
}
/**
 * @描述 关闭
 */
function closeData({ id }) {
  ElMessageBox.confirm('是否执行该操作', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
  })
    .then((res) => {
      api.closeSave({ id }).then((res: any) => {
        if (res.code === 200) {
          getList()
          successMessage('关闭成功')
        } else {
          errorMessage(res.message)
        }
      })
    })
    .catch(() => ({}))
}
/**
 * @描述 查看详情 (回显)
 */
function seeData({ id }) {
  api.getContentByMainId({ id }).then((res: any) => {
    state.showEditDialog = true
    if (res.code === 200) {
      state.editTableData = res.data
    }
  })
}

function pageChange(data) {
  state.listQuery.current = data
  getList()
}
function sizeChange(data) {
  state.listQuery.size = data
  getList()
}

function timeFilter(createTime1) {
  let dateTime = ''
  if (!createTime1) {
    return ''
  }
  const createTime = String(createTime1)
  if (createTime.length == 8) {
    dateTime = `${createTime.slice(0, 4)}-${createTime.slice(4, 6)}-${createTime.slice(6, 8)}`
  } else if (createTime.length == 14) {
    dateTime = `${createTime.slice(0, 4)}-${createTime.slice(4, 6)}-${createTime.slice(6, 8)} ${createTime.slice(
      8,
      10
    )}:${createTime.slice(10, 12)}:${createTime.slice(12, 14)}`
  }

  return dateTime
}
const instance: any = getCurrentInstance()
onMounted(() => {
  getList().then((res) => {
    let row: any = state.tableData.filter((ele) => ele.typeName === '审核通过')
    if (row.length) {
      row = row[0]
      instance.refs[`seeRef${row.id}`].$el.click && instance.refs[`seeRef${row.id}`].$el.click()
    }
  })
  api.getUserJobRoles().then((res: any) => {
    if (res.code === 200) {
      state.userJobRoles = res.data
    }
  })
})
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

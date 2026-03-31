<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 08:34:26
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { saveSealReturn, sealCollectionByHouseCode } from '@/api/dataDocking'
import TitleBar from '@/components/TitleBar/blue.vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  sealId: '',
  userIdList: [],
  returnDate: moment(moment().startOf('day').valueOf()).format('YYYY-MM-DD'),
  returnMode: '',
  returnType: '',
  returnUserId: '',
})
const houseCode = ref('')
const searchLoading = ref(false)
const dialogStatus = ref(0)
const tableRef = ref(null)
const tableList = ref([])
const checkedRow = ref(null)
const returnTypeOptions = ref([
  {
    value: 1,
    label: '举报返还',
  },
  {
    value: 2,
    label: '到期返还',
  },
  {
    value: 3,
    label: '售出',
  },
  {
    value: 4,
    label: '取消',
  },
  {
    value: 5,
    label: '回访',
  },
])
// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      saveSealReturn(form)
        .then((res) => {
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '操作成功!',
            })
            submitLoading.value = false
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}
const onSearch = () => {
  searchLoading.value = true
  dialogStatus.value = 1
  sealCollectionByHouseCode(houseCode.value)
    .then((res) => {
      searchLoading.value = false
      if (res.code === 200) {
        tableList.value = res.data || []
      }
    })
    .catch(() => {
      searchLoading.value = false
    })
}

const onRowClick = (row, column, event) => {
  if (checkedRow.value && checkedRow.value.id === row.id) {
    checkedRow.value = null
    tableRef.value.setCurrentRow(null)
  } else {
    checkedRow.value = row
    form.sealId = row.id
  }
}

const onTableCancel = () => {
  emits('close')
}

watch(
  () => form.userIdList,
  (val) => {
    if (val && val.length > 0) {
      form.returnUserId = val[val.length - 1]
    }
  },
)

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      if (props.data.size) {
        for (const iterator of props.data) {
          form[iterator[0]] = iterator[1]
        }
      }
    } else {
      Object.assign(form, defaultParams())
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    width="1000px"
    @close="emits('close')"
  >
    <div>
      <div style="display: flex">
        <el-input
          v-model.trim="houseCode"
          placeholder="请输入房源编号查询收款信息"
          style="width: 300px"
        />
        <el-button
          type="primary"
          :loading="searchLoading"
          style="margin-left: 24px"
          @click="onSearch"
          >查询</el-button
        >
      </div>
      <div v-if="dialogStatus === 1" class="preview-box">
        <TitleBar style="margin-top: 12px"
          ><template #title>收款单信息</template></TitleBar
        >
        <div class="container">
          <el-alert
            style="margin-top: 12px"
            title="单击表格项，可选中收款信息，选中后点击确定即可提交！"
            type="success"
          />
          <el-table
            ref="tableRef"
            :data="tableList"
            highlight-current-row
            size="mini"
            border
            style="margin-top: 12px"
            @row-click="onRowClick"
          >
            <el-table-column
              width="100"
              type="index"
              label="序号"
              align="center"
            >
              <template #default="scope">
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                >
                  <iconify-icon-offline
                    v-if="checkedRow && checkedRow.id === scope.row.id"
                    icon="check"
                    class="icon-check"
                  />
                  <span v-else>{{ scope.$index + 1 }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="sealCode" label="单据编号" min-width="210" />
            <el-table-column prop="sealDate" label="单据日期" min-width="150" />
            <el-table-column
              prop="sealUserName"
              label="封盘人名称"
              min-width="130"
            />
            <el-table-column
              prop="sealDept"
              label="封盘人部门"
              min-width="210"
            />
            <el-table-column
              prop="sealWater"
              label="流水编号"
              min-width="180"
            />
            <el-table-column
              prop="houseName"
              label="房源名称"
              min-width="180"
            />
            <el-table-column
              prop="sealAmount"
              label="封盘金额(元)"
              min-width="140"
            />
            <el-table-column
              prop="bankInfo"
              label="银行卡信息"
              min-width="200"
            />
            <el-table-column
              prop="checkStatusName"
              label="审核状态"
              min-width="130"
            />
            <el-table-column
              prop="checkDate"
              label="审核日期"
              min-width="140"
            />
            <el-table-column
              prop="checkUserName"
              label="审核人名称"
              min-width="140"
            />
            <el-table-column
              prop="checkDept"
              label="审核人部门"
              min-width="180"
            />
            <el-table-column
              prop="collectionModeName"
              label="收款方式"
              min-width="130"
            />
            <el-table-column label="是否返还" min-width="130">
              <template #default="scope">
                {{ scope.row.checkReturn == 0 ? '否' : '是' }}
              </template>
            </el-table-column>
            <el-table-column prop="account" label="记账信息" min-width="180" />
            <el-table-column prop="remark" label="备注" min-width="240" />
          </el-table>
          <div class="footer">
            <el-button @click="onTableCancel">取消</el-button>
            <el-button type="primary" @click="dialogStatus = 2">确定</el-button>
          </div>
        </div>
      </div>
    </div>
    <template v-if="dialogStatus === 2">
      <div class="chek_room_style" style="margin-top: 12px">
        <div>
          <span>单据编号: </span>
          <span class="color9">{{ checkedRow.sealCode }}</span>
        </div>
        <div>
          <span>单据日期: </span>
          <span class="color9">{{ checkedRow.sealDate }}</span>
        </div>
        <div>
          <span>封盘人名称: </span>
          <span class="color9">{{ checkedRow.sealUserName }}</span>
        </div>
        <div>
          <span>封盘人部门: </span>
          <span class="color9">{{ checkedRow.sealDept }}</span>
        </div>
        <div>
          <span>流水编号: </span>
          <span class="color9">{{ checkedRow.sealWater }}</span>
        </div>
        <div>
          <span>房源名称: </span>
          <span class="color9">{{ checkedRow.houseName }}</span>
        </div>
        <div>
          <span>封盘金额(元): </span>
          <span class="color9">{{ checkedRow.sealAmount }}</span>
        </div>
        <div>
          <span>银行卡信息: </span>
          <span class="color9">{{ checkedRow.bankInfo }}</span>
        </div>
        <div>
          <span>审核状态: </span>
          <span class="color9">{{ checkedRow.checkStatusName }}</span>
        </div>
        <div>
          <span>审核日期: </span>
          <span class="color9">{{ checkedRow.checkDate }}</span>
        </div>
        <div>
          <span>审核人名称: </span>
          <span class="color9">{{ checkedRow.checkUserName }}</span>
        </div>
        <div>
          <span>审核人部门: </span>
          <span class="color9">{{ checkedRow.checkDept }}</span>
        </div>
        <div>
          <span>收款方式: </span>
          <span class="color9">{{ checkedRow.collectionModeName }}</span>
        </div>
        <div>
          <span>是否返还: </span>
          <span class="color9">{{
            checkedRow.checkReturn === 0 ? '否' : '是'
          }}</span>
        </div>
        <div>
          <span>记账信息: </span>
          <span class="color9">{{ checkedRow.account }}</span>
        </div>
        <div class="border-bottom full-width">
          <span style="width: 116px">备注: </span>
          <span class="last-line">{{ checkedRow.remark }}</span>
          <!-- <span class="last-line">
                <el-tooltip effect="dark" :content="checkedRow.remark" placement="top-start">
                  <el-link
                    class="link-tooltip"
                    type="primary"
                  >{{ checkedRow.remark ? `${checkedRow.remark.substr(0, 10)}...` : '' }}</el-link>
                </el-tooltip>
              </span> -->
        </div>
      </div>
      <el-divider />
      <el-form
        ref="modalFormRef"
        :model="form"
        :rules="rules"
        label-width="100px"
      >
        <el-row :gutter="12">
          <el-col :span="12">
            <el-form-item label="返还人" prop="userIdList">
              (替换成PeopleSearch组件)
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单据日期	" prop="returnDate">
              <el-date-picker
                v-model="form.returnDate"
                value-format="YYYY-MM-DD"
                class="hz-w200"
                type="date"
                placeholder="选择日期"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="返还方式" prop="returnMode">
              <el-select
                v-model="form.returnMode"
                placeholder="请选择"
                class="hz-w200"
              >
                <el-option label="转工资" :value="1" />
                <el-option label="公司扣回" :value="2" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="返还类型" prop="returnType">
              <el-select
                v-model="form.returnType"
                placeholder="请选择"
                class="hz-w200"
              >
                <el-option
                  v-for="item in returnTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </template>
    <template v-if="dialogStatus === 2" #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
.icon-check {
  color: #fff;
  background: #67c23a;
}

.flex-wrap {
  display: flex;
  justify-content: flex-start;
  :deep(.el-link) {
    width: 100px;
  }
}

:deep(.el-table, .cell) {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chek_room_style {
  display: flex;
  flex-wrap: wrap;
  .border-bottom {
    border: 1px solid #ebeef2;
  }
  div {
    width: 320px;
    border: 1px solid #ebeef2;
    border-bottom: 0;
    display: flex;
    justify-content: space-between;
    span:first-child {
      width: 136px;
      height: 46px;
      font-size: 14px;
      color: #646a73;
      background: #ebeef2;
      display: inline-block;
      text-align: center;
      line-height: 46px;
    }
    span:last-child {
      width: 234px;
      text-align: center;
      display: inline-block;
      line-height: 46px;
    }
  }
  .full-width {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>

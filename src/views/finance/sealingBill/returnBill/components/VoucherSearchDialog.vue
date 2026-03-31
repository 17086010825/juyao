<!--
 * @Description: 新增收款还款单
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-01 09:52:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-09-01 14:59:23
-->
<template>
  <el-dialog
    title="选择收款信息"
    width="1060px"
    :model-value="true"
    :before-close="onCancel"
  >
    <div>
      <div class="hz-flex-row-start hz-mb10">
        <el-input
          v-model="houseCode"
          placeholder="请输入房源编号查询收款信息"
          class="w300"
        />
        <el-button type="primary" @click="onSearch(), (data.dialogStatus = 1)"
          >查询</el-button
        >
      </div>
      <div v-if="dialogStatus === 1" class="preview-box">
        <TitleBar title="收款单信息" />
        <div class="container">
          <el-alert
            class="mb10"
            title="单击表格项，可选中收款信息，选中后点击确定即可提交！"
            type="success"
          />
          <TableBox
            :show-setting="false"
            :total="total"
            :current="pageQuery.current"
            :size="pageQuery.size"
            @current-change="currentChange"
            @size-change="sizeChange"
          >
            <template #default>
              <el-table
                ref="tableRef"
                :data="list"
                highlight-current-row
                size="mini"
                border
                class="mb10"
                @row-click="onRowClick"
              >
                <el-table-column
                  width="100"
                  type="index"
                  label="序号"
                  align="center"
                >
                  <template #default="scope">
                    <i
                      v-if="checkedRow && checkedRow.id === scope.row.id"
                      class="el-icon-check"
                    />
                    <span v-else>{{ scope.$index + 1 }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="sealCode"
                  label="单据编号"
                  min-width="210"
                />
                <el-table-column
                  prop="sealDate"
                  label="单据日期"
                  min-width="150"
                />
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
                <el-table-column
                  prop="account"
                  label="记账信息"
                  min-width="180"
                />
                <el-table-column prop="remark" label="备注" min-width="240" />
              </el-table>
            </template>
          </TableBox>
          <div class="hz-flex-row-end">
            <el-button @click="onCancel">取消</el-button>
            <el-button type="primary" @click="dialogStatus = 2">确定</el-button>
          </div>
        </div>
      </div>
    </div>
    <template v-if="dialogStatus === 2">
      <el-row class="reconciliation-info">
        <el-col :span="24">
          <div class="chek_room_style">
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
            </div>
          </div>
        </el-col>
      </el-row>
      <el-divider />
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-row :gutter="12">
          <el-col :span="12">
            <el-form-item label="返还人" prop="userIdList">
              <PeopleSearch
                v-model="form.userIdList"
                placeholder="请选择"
                style="width: 200px"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单据日期	" prop="returnDate">
              <el-date-picker
                v-model="form.returnDate"
                value-format="yyyy-MM-dd"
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
                  v-for="item in enumMap['CollectionReturnTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </template>
    <div v-if="dialogStatus === 2" class="plr32">
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="saveLoading" @click="onSubmit"
        >确定</el-button
      >
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import moment from 'moment'
import * as api from '@/api/dataDocking'
import { successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
import { useList } from '@/hook/useTable/useList'
import { sealCollectionByHouseCode } from '@/api/dataDocking'
const { enumMap, initEnum } = useEnum()
initEnum()
const data = reactive({
  loading: false,
  saveLoading: false,
  visible: true,
  houseCode: '',
  search: {
    current: 1,
    size: 10,
    houseCode: '',
  },
  form: {
    sealId: '',
    userIdList: [],
    returnDate: moment().format('YYYY-MM-DD'),
    returnMode: '',
    returnType: '',
    returnUserId: '',
  },
  dialogStatus: 0,
  checkedRow: {},
  rules: {
    userIdList: [{ required: true, message: '请选择', trigger: 'change' }],
    returnDate: [{ required: true, message: '请选择', trigger: 'change' }],
    returnMode: [{ required: true, message: '请选择', trigger: 'change' }],
    returnType: [{ required: true, message: '请选择', trigger: 'change' }],
  },
  returnTypeOptions: [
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
  ],
})
const {
  loading,
  saveLoading,
  visible,
  houseCode,
  search,
  form,
  dialogStatus,
  checkedRow,
  rules,
  returnTypeOptions,
} = toRefs(data)
const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  requestColumnsChange,
  initTableColumns,
} = useList(sealCollectionByHouseCode, data.search)
watchEffect(() => {
  if (data.form.userIdList && data.form.userIdList.length > 0) {
    data.form.returnUserId =
      data.form.userIdList[data.form.userIdList.length - 1]
  }
})
const tableRef = ref()
function onRowClick(row, column, event) {
  if (data.checkedRow && data.checkedRow.id === row.id) {
    data.checkedRow = null
    unref(tableRef).setCurrentRow(null)
  } else {
    data.checkedRow = row
    data.form.sealId = row.id
  }
}
const formRef = ref()
const emits = defineEmits(['determine', 'cancel'])
function onSubmit() {
  unref(formRef).validate((valid) => {
    if (valid) {
      data.saveLoading = true
      api
        .saveSealReturn(data.form)
        .then((res) => {
          successMessage('操作成功')
          data.saveLoading = false
          emits('determine')
        })
        .catch(() => {
          data.saveLoading = false
        })
    }
  })
}
function onCancel() {
  emits('cancel')
}
</script>
<style lang="scss" scoped>
.mb10 {
  margin-bottom: 10px;
}
.flex-wrap {
  display: flex;
  justify-content: flex-start;
  :deep(.el-link) {
    width: 100px;
  }
}
.el-icon-check {
  color: #fff;
  background: #67c23a;
}
:deep() .el-table .cell {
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

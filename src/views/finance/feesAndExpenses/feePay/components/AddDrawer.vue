<!--
 * @Author: bowen
 * @Date: 2022-09-29 10:45:09
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-08 16:24:53
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { useCostVoucher } from '../hooks/index'
import { pagepayee, saveList } from '@/api/cost'
import TableVue from './Table.vue'

/**
 * @description:默认行数据
 * @return {*}
 */
const defaultData = () => ({
  deptName: '',
  houseAddress: '',
  summary: '',
  debitNumber: '',
  name: '',
  typeName: '',
  accountTitle: '',
  amortizationStatus: 1,
  amount: '',
})

const props = defineProps({
  visible: {
    type: Boolean,
  },
  status: {
    type: String,
    default: 'add',
  },
  data: {
    type: Object as PropType<any>,
    default: new Map(),
  },
})
const emits = defineEmits(['close', 'after-submit'])

const tableRef = ref(null)

const tableData = ref([])

const form = reactive({
  voucherCodePaper: '', // 纸质编号
  payeeAccount: '', // 收款人
  payeeName: '', //收款人账号
})

const { costVoucherData, getCostVoucher } = useCostVoucher()

/**
 * @description: 收款人搜索联想
 * @param {*} queryString
 * @param {*} cb
 * @return {*}
 */
const querySearch = (queryString, cb) => {
  pagepayee({ name: queryString })
    .then((res) => {
      if (res.code === 200) {
        cb(res.data)
      }
    })
    .catch(() => {
      cb()
    })
}

/**
 * @description: 收款联想列表选择
 * @param {*} item
 * @return {*}
 */
const handleSelect = (item) => {
  form.payeeName = item.name
  form.payeeAccount = item.account
}

/**
 * @description:添加一行
 * @return {*}
 */
const handleAddRow = () => {
  tableData.value.push(defaultData())
}

/**
 * @description:移除这一行
 * @return {*}
 */
const handleRemove = (index) => {
  tableData.value.splice(index, 1)
}

const confirmClick = async () => {
  const params = {
    detail: tableRef.value.editForm,
    costVoucherType: 1,
    keepAccounts: '系统记账',
    payeeAccount: form.payeeAccount,
    payeeName: form.payeeName,
    voucherCode: costVoucherData.value.voucherCode,
    voucherCodePaper: form.voucherCodePaper,
    voucherTime: costVoucherData.value.voucherTime,
  }
  tableRef.value.editForm.forEach((row) => {
    row.departmentId = row.deptIdList?.length ? row.deptIdList[row.deptIdList.length - 1] : ''
  })
  try {
    const res = await saveList(params)
    if (res.code === 200) {
      ElMessage({
        type: 'success',
        message: '保存成功',
      })
      emits('after-submit')
    }
  } catch (e) {
    console.log(e)
  }
}

watch(
  () => props.visible,
  (val) => {
    if (val) {
      if (props.status === 'copy') {
        nextTick(() => {
          // 复制详情表格数据
          tableData.value = props.data.get('detail')
          Object.assign(form, {
            voucherCodePaper: '', // 纸质编号
            payeeAccount: '', // 收款人
            payeeName: '', //收款人账号
          })
        })
      } else {
        tableData.value = [defaultData()]
      }
      getCostVoucher()
    }
  }
)
</script>

<template>
  <el-drawer
    :model-value="visible"
    title="新增"
    direction="btt"
    size="90%"
    destroy-on-close
    :close-on-click-modal="false"
    @close="emits('close')"
  >
    <div class="header_row">
      <div class="kv">
        <div class="key">单据编号：</div>
        <div class="value">{{ costVoucherData.voucherCode }}</div>
      </div>
      <div class="kv">
        <div class="key">单据日期：</div>
        <div class="value">{{ costVoucherData.voucherTime }}</div>
      </div>
      <div class="kv">
        <div class="key">纸质编号：</div>
        <div class="value">
          <el-input v-model="form.voucherCodePaper" placeholder="请输入编号" clearable />
        </div>
      </div>
      <div class="kv">
        <div class="key">收款人：</div>
        <div class="value">
          <el-autocomplete
            v-model="form.payeeName"
            :fetch-suggestions="querySearch"
            :trigger-on-focus="false"
            style="width: 150px"
            placeholder="姓名"
            @select="handleSelect"
          >
            <template #default="{ item }">
              <span>{{ item.name }} - {{ item.account }}</span>
            </template>
          </el-autocomplete>
          <el-input
            v-model="form.payeeAccount"
            clearable
            placeholder="账号"
            style="margin-left: 8px"
            onkeyup="this.value = this.value.replace(/[^\d]/g,'');"
          />
        </div>
      </div>
    </div>

    <el-divider />

    <TableVue ref="tableRef" :data="tableData" type="edit" @add-row="handleAddRow" @handle-remove="handleRemove" />
    <el-divider />

    <div class="footer_row">
      <div class="kv">
        <div class="key">制单人：</div>
        <div class="value">{{ `-` }}</div>
      </div>
      <div class="kv">
        <div class="key">审核人：</div>
        <div class="value">{{ `-` }}</div>
      </div>
      <div class="kv">
        <div class="key">付款人：</div>
        <div class="value">{{ `-` }}</div>
      </div>
      <div class="kv">
        <div class="key">记账人：</div>
        <div class="value">系统记账</div>
      </div>
    </div>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="emits('close')">取消</el-button>
        <el-button type="primary" @click="confirmClick">提交</el-button>
      </div>
    </template>
  </el-drawer>
</template>

<style lang="scss" scoped>
.header_row,
.footer_row {
  display: flex;
  justify-content: space-between;
  .kv {
    display: flex;
    align-items: center;
    .key {
      font-size: var(--el-font-size-base);
      color: var(--el-text-color-regular);
    }
    .value {
      display: flex;
      font-size: var(--el-font-size-base);
      color: var(--el-text-color-primary);
      margin-left: 6px;
    }
  }
}
</style>

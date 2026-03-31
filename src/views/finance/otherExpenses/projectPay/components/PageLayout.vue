<!--
 * @Author: bowen
 * @Date: 2022-09-29 10:14:39
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-08 16:26:00
 * @Description: 页面布局
-->
<script setup lang="ts">
import { pagepayee } from '@/api/cost'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  isEdit: Boolean,
})

const form = reactive({
  voucherCodePaper: '',
  payeeAccount: '',
  payeeName: '',
  id: null,
})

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

watch(
  () => props.data,
  () => {
    form.voucherCodePaper = props.data.voucherCodePaper
    form.payeeAccount = props.data.payeeAccount
    form.payeeName = props.data.payeeName
    form.id = props.data.id
  }
)

defineExpose({
  form,
})
</script>

<template>
  <!-- <el-alert
    title="温馨提示:在 ' 金额(元) ' 处敲回车可以新增一行哦~也可点击上方 ' 新增一行 ' 按钮~"
    type="info"
    style="margin-bottom: 12px"
  /> -->
  <div class="header_row">
    <div class="kv">
      <div class="key">单据编号：</div>
      <div class="value">{{ data.voucherCode }}</div>
    </div>
    <div class="kv">
      <div class="key">单据日期：</div>
      <div class="value">{{ data.voucherTime }}</div>
    </div>
    <div class="kv">
      <div class="key">纸质编号：</div>
      <div class="value">
        <el-input v-if="isEdit" v-model="form.voucherCodePaper" placeholder="请输入编号" clearable />
        <template v-else>{{ data.voucherCodePaper }}</template>
      </div>
    </div>
    <div class="kv">
      <div class="key">收款人：</div>
      <div class="value">
        <template v-if="isEdit">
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
        </template>
        <template v-else>{{ data.payeeName }} - {{ data.payeeAccount }}</template>
      </div>
    </div>
  </div>
  <el-divider />
  <slot />
  <el-divider />
  <div class="footer_row">
    <div class="kv">
      <div class="key">制单人：</div>
      <div class="value">{{ data.createByName }}</div>
    </div>
    <div class="kv">
      <div class="key">审核人：</div>
      <div class="value">{{ data.checkUserName }}</div>
    </div>
    <div class="kv">
      <div class="key">付款人：</div>
      <div class="value">{{ data.payer }}&nbsp;{{ data.paymentAccount }}</div>
    </div>
    <div class="kv">
      <div class="key">记账人：</div>
      <div class="value">{{ data.keepAccounts }}</div>
    </div>
  </div>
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

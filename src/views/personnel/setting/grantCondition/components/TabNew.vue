<!--
 * @Description: 新房交易配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 18:20:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 10:14:38
-->
<script setup lang="ts">
import type * as GrantType from '@/views/personnel/setting/grantCondition/types'
import useRules from '@/hook/useRules'
import useDialog from '@/hook/useDialog'
import { isLoading as loading } from '@/utils/http'
import useGrantConfig from '@/views/personnel/setting/grantCondition/hook/useGrantConfig'
import NewChangeHistory from '@/views/personnel/setting/grantCondition/dialog/NewChangeHistory.vue'

const DEAL_TYPE = 1
const formRef = ref(null)
const { dialog, openDialog, closeDialog } = useDialog()
const { init, formState, submitForm, handleCancel } = useGrantConfig(DEAL_TYPE)
onMounted(() => {
  init()
})
</script>

<template>
  <div class="new-config-container">
    <TitleBar>
      <template #title>中介类工资</template>
      <template #right>
        <el-button
          v-auth="['wageGrantCondition:changeRecordPage']"
          type="primary"
          link
          @click="openDialog('NewChangeHistory')"
          >变更记录</el-button
        >
      </template>
    </TitleBar>
    <el-form
      ref="formRef"
      status-icon
      label-width="100px"
      class="jy-form"
      :model="formState"
    >
      <el-form-item
        label="有无欠款"
        prop="zjDebt"
        :rules="[
          {
            required: true,
            message: '请选择有无欠款',
            trigger: 'change',
          },
        ]"
      >
        <el-radio-group v-model="formState.zjDebt">
          <el-radio :label="0">不限</el-radio>
          <el-radio :label="1">无欠款</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        label="是否成销"
        prop="zjSales"
        :rules="[
          {
            required: true,
            message: '请选择是否成销',
            trigger: 'change',
          },
        ]"
      >
        <el-radio-group v-model="formState.zjSales">
          <el-radio :label="0">不限</el-radio>
          <el-radio :label="1">已成销</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        label="下预售证"
        prop="zjLicensing"
        :rules="[
          {
            required: true,
            message: '请选择是否下 预售证',
            trigger: 'change',
          },
        ]"
      >
        <el-radio-group v-model="formState.zjLicensing">
          <el-radio :label="0">不限</el-radio>
          <el-radio :label="1">是</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <div class="submit-btn-wrap">
      <el-button @click="handleCancel">取 消</el-button>
      <el-button :loading="loading" type="primary" @click="submitForm(formRef)"
        >保 存</el-button
      >
    </div>

    <!-- 变更记录 -->
    <NewChangeHistory
      v-if="dialog[`NewChangeHistory`]"
      :deal-type="DEAL_TYPE"
      @close="closeDialog('NewChangeHistory')"
    />
  </div>
</template>

<style lang="scss" scoped>
.new-config-container {
  .sub-title {
    :deep(.el-form-item__label) {
      color: #c0c4cc;
    }
  }
  .des-text {
    margin: 0 15px;
  }
  .tip {
    color: #bd3124;
  }
  .submit-btn-wrap {
    position: fixed;
    bottom: 70px;
    right: 70px;
  }
}
</style>

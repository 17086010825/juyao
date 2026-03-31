<!--
 * @Description: 非房产交易配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 19:28:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-23 09:36:15
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import { isLoading as loading } from '@/utils/http'
import useGrantConfig from '@/views/personnel/setting/grantCondition/hook/useGrantConfig'
import OtherChangeHistory from '@/views/personnel/setting/grantCondition/dialog/OtherChangeHistory.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const formRef = ref(null)
const DEAL_TYPE = 7
const { init, formState, submitForm, handleCancel } = useGrantConfig(DEAL_TYPE)

onMounted(() => {
  init()
})
</script>

<template>
  <div class="other-config-container">
    <TitleBar>
      <template #title>中介类工资</template>
      <template #right>
        <el-button
          v-auth="['wageGrantCondition:changeRecordPage']"
          type="primary"
          link
          @click="openDialog('OtherChangeHistory')"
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
      <TitleBar>
        <template #title>金融类工资</template>
      </TitleBar>
      <el-form-item
        label="有无欠款"
        prop="jrDebt"
        :rules="[
          {
            required: true,
            message: '请选择有无欠款',
            trigger: 'change',
          },
        ]"
      >
        <el-radio-group v-model="formState.jrDebt">
          <el-radio :label="0">不限</el-radio>
          <el-radio :label="1">无欠款</el-radio>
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
    <OtherChangeHistory
      v-if="dialog[`OtherChangeHistory`]"
      :deal-type="DEAL_TYPE"
      @close="closeDialog('OtherChangeHistory')"
    />
  </div>
</template>

<style lang="scss" scoped>
.other-config-container {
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

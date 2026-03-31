<!--
 * @Description: 二手交易配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 11:03:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 19:04:48
-->
<script setup lang="ts">
import useRules from '@/hook/useRules'
import useDialog from '@/hook/useDialog'
import { isLoading as loading } from '@/utils/http'
import useGrantConfig from '@/views/personnel/setting/grantCondition/hook/useGrantConfig'
import SecondChangeHistory from '@/views/personnel/setting/grantCondition/dialog/SecondChangeHistory.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const DEAL_TYPE = 2
const formRef = ref(null)
const formRule = useRules()

const { init, formState, nodeList, submitForm, handleCancel } =
  useGrantConfig(DEAL_TYPE)

const nodeEnum = computed(() => {
  return (nodeList.value || []).map((v) => ({ label: v.nodeName, code: v.id }))
})

onMounted(() => {
  init()
})
</script>

<template>
  <div class="second-config-container">
    <TitleBar>
      <template #title>中介类工资</template>
      <template #right>
        <el-button
          v-auth="['wageGrantCondition:changeRecordPage']"
          type="primary"
          link
          @click="openDialog('SecondChangeHistory')"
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
      <el-form-item label="办件进度" class="sub-title">
        <div class="tip">
          注:如果交易中选择的是无办件,系统会略过办件进度的条件,当做满足处理.
        </div>
      </el-form-item>
      <el-form-item label="一次性付款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="zjOnce"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.zjOnce"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="按揭贷款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="zjMortgage"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.zjMortgage"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="公积金贷款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="zjFund"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.zjFund"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="混合贷款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="zjMix"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.zjMix"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="其它条件" class="sub-title" />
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
        label="交接单"
        prop="zjReceipt"
        :rules="[
          {
            required: true,
            message: '请选择交接单',
            trigger: 'change',
          },
        ]"
      >
        <el-radio-group v-model="formState.zjReceipt">
          <el-radio :label="0">不限</el-radio>
          <el-radio :label="1">无欠款</el-radio>
        </el-radio-group>
      </el-form-item>
      <TitleBar><template #title>金融类工资</template></TitleBar>
      <el-form-item label="办件进度" class="sub-title">
        <div class="tip">
          注:如果交易中选择的是无办件,系统会略过办件进度的条件,当做满足处理.
        </div>
      </el-form-item>
      <el-form-item label="一次性付款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="jrOnce"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.jrOnce"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="按揭贷款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="jrMortgage"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.jrMortgage"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="公积金贷款">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="jrFund"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.jrFund"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="混合贷款" prop="direction">
        <el-input model-value="流程完结" disabled style="width: 80px" />
        <span class="des-text">或</span>
        <el-form-item
          prop="jrMix"
          :rules="
            formRule.selectRule({
              required: false,
              message: '请选择可结工资的流程节点',
            })
          "
        >
          <el-select
            v-model="formState.jrMix"
            placeholder="请选择可结工资的流程节点"
            class="jy-el-select"
            clearable
          >
            <el-option
              v-for="item in nodeEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form-item>
      <el-form-item label="其它条件" class="sub-title" />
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
      <el-form-item
        label="交接单"
        prop="jrReceipt"
        :rules="[
          {
            required: true,
            message: '请选择交接单',
            trigger: 'change',
          },
        ]"
      >
        <el-radio-group v-model="formState.jrReceipt">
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
    <SecondChangeHistory
      v-if="dialog[`SecondChangeHistory`]"
      :deal-type="DEAL_TYPE"
      @close="closeDialog('SecondChangeHistory')"
    />
  </div>
</template>

<style lang="scss" scoped>
.second-config-container {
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

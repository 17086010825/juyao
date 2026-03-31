<!--
 * @Description:罚款记录-批量交款
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 11:09:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 21:29:50
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as PenaltyType from '@/views/personnel/penalty/penaltyHistory/types'
import { isLoading as loading } from '@/utils/http'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'
import usePenaltyPaymentDialog from '@/views/personnel/penalty/penaltyHistory/hook/usePenaltyPaymentDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 奖励id
  listId: {
    type: String,
    default: null,
  },
  checkedList: {
    type: Array,
    default: () => [],
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<PenaltyType.BatchPenaltyForm>({
  list: [],
})

const {
  init,
  bankCardInfo,
  submitForm,
  handleRemove,
  closePenaltyPaymentDialog,
} = usePenaltyPaymentDialog(props, formState)

const handleBankChange = (bankId, index) => {
  const bankList = bankCardInfo.value || []
  const findObj = bankList.find((v) => v.id === bankId)
  if (findObj.id) {
    formState.list[index].paymentBankName = findObj.bankMsg
  }
}

onMounted(() => {
  init()
})
</script>

<template>
  <div class="penalty-payment-dialog">
    <el-dialog
      :model-value="true"
      draggable
      fullscreen
      width="1160px"
      title="批量交款"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closePenaltyPaymentDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="110px"
        class="jy-form"
        :model="formState"
      >
        <el-row :gutter="20" class="row-header">
          <el-col :span="2">交款人</el-col>
          <el-col :span="3">部门</el-col>
          <el-col :span="3">身份证号</el-col>
          <el-col :span="2">罚款项目</el-col>
          <el-col :span="3">罚款金额</el-col>
          <el-col :span="3">收款银行</el-col>
          <el-col :span="3">流水号</el-col>
          <el-col :span="3">备注</el-col>
          <el-col :span="2">操作</el-col>
        </el-row>
        <el-row
          v-for="(item, index) in formState.list"
          :key="index"
          class="row-list-item"
          :gutter="20"
        >
          <el-col :span="2">
            <el-form-item label-width="0">{{ item.userName }}</el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label-width="0">
              {{ item.deptName }}
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label-width="0">
              {{ item.idCard }}
            </el-form-item>
          </el-col>
          <el-col :span="2">
            <el-form-item label-width="0">
              {{ item.fineItemName }}
            </el-form-item>
          </el-col>
          <!-- 罚款金额 -->
          <el-col :span="3">
            <el-form-item label-width="0"> {{ item.fineSum }} 元</el-form-item>
          </el-col>
          <!-- 收款银行 -->
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.paymentBankId'"
              :rules="[
                {
                  required: true,
                  message: '请选择收款银行',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.list[index].paymentBankId"
                placeholder="请选择收款银行"
                class="jy-el-select"
                @change="handleBankChange($event, index)"
              >
                <el-option
                  v-for="item in bankCardInfo || []"
                  :key="item.id"
                  :label="item.bankMsg"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 流水号 -->
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.paymentNumber'"
              :rules="[
                {
                  required: true,
                  message: '请输入流水号',
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                v-model="formState.list[index].paymentNumber"
                placeholder="请输入流水号"
              />
            </el-form-item>
          </el-col>
          <!-- 备注 -->
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.paymentRemark'"
              :rules="[
                {
                  required: false,
                  message: '请输入备注信息',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.list[index].paymentRemark"
                type="text"
                show-word-limit
                maxlength="50"
                placeholder="请输入备注信息"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="2">
            <el-button
              type="danger"
              circle
              :icon="useRenderIcon('minus')"
              @click="handleRemove(index, formState)"
            />
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closePenaltyPaymentDialog(emits)">取消</el-button>
          <el-button
            :disabled="formState.list?.length === 0"
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef, emits)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.row-header {
  padding-bottom: 10px;
  border-bottom: 1px solid #ccc;
}
.row-list-item {
  margin-top: 6px;
  border-bottom: 1px solid #ccc;
  height: 50px;
}
</style>

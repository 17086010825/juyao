<!--
 * @Description: 修改罚款信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 15:04:25
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 20:10:56
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as PenaltyType from '@/views/personnel/penalty/penaltyHistory/types'
import { isLoading as loading } from '@/utils/http'
import { getTreeNodePath } from '@/utils/utils'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'
import useEditPenaltyDialog from '@/views/personnel/penalty/penaltyHistory/hook/useEditPenaltyDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 奖励id
  listId: {
    type: String,
    default: null,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<PenaltyType.UpdatePenaltyDialogForm>({
  id: props.listId,
  idCard: null,
  userIdList: [],
  userId: null,
  fineItem: null,
  fineSum: null,
  paymentWay: null,
  remark: null,
  version: 0,
})

const { init, enumMap, submitForm, closeEditPenaltyDialog } =
  useEditPenaltyDialog(props, formState)

const handleFormatUser = (result, index) => {
  console.log('🚀 ~ file: AddIncentiveDialog.vue:55 ~ result:', result)
  formState.userId = result.id
  formState.idCard = result.idCard
}

const handleUserReady = (tree, index) => {
  const treePath = getTreeNodePath(tree, formState.userId, 'id')
  formState.userIdList = treePath
}

onMounted(() => {
  init()
})
</script>

<template>
  <div class="inventive-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      width="860px"
      title="新增罚款"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeEditPenaltyDialog(emits)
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
        <el-row>
          <el-col :span="12">
            <el-form-item
              label="被罚款人"
              prop="userIdList"
              :rules="[
                {
                  required: true,
                  message: '请选择被罚款人',
                  trigger: 'change',
                },
              ]"
            >
              <PeopleSearch
                v-model="formState.userIdList"
                has-format
                placeholder="请选择被罚款人"
                @format="handleFormatUser"
                @ready="handleUserReady"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="罚款项目"
              prop="fineItem"
              :rules="[
                {
                  required: true,
                  message: '请选择罚款项目',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.fineItem"
                placeholder="请选罚款项目"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['fine_item']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="罚款金额"
              prop="fineSum"
              :rules="[
                {
                  required: true,
                  message: '请输入罚款金额',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.fineSum"
                v-number="2"
                placeholder="请输入罚款金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="交款方式"
              prop="paymentWay"
              :rules="[
                {
                  required: true,
                  message: '请选择交款方式',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.paymentWay"
                placeholder="请选择交款方式"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['WageFinePaymentStateEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="备注"
              prop="remark"
              :rules="[
                {
                  required: true,
                  message: '请输入备注信息',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.remark"
                type="text"
                show-word-limit
                maxlength="50"
                placeholder="请输入备注信息"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeEditPenaltyDialog(emits)">取消</el-button>
          <el-button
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

<style lang="scss" scoped></style>

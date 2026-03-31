<!--
 * @Description: 编辑奖励记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 15:30:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 16:04:01
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as HistoryType from '@/views/personnel/incentive/history/types'
import { isLoading as loading } from '@/utils/http'
import { getTreeNodePath } from '@/utils/utils'
import useEditIncentiveDialog from '@/views/personnel/incentive/history/hook/useEditIncentiveDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 奖励id
  listId: {
    type: String,
    default: null,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<HistoryType.UpdateInventiveForm>({
  id: null,
  userIdList: [],
  userId: null,
  idCard: null,
  awardItem: null,
  awardSum: null,
  remark: null,
  version: null,
})

const { init, enumMap, submitForm, closeEditIncentiveDialog } =
  useEditIncentiveDialog(props, formState)

const handleFormatUser = (result, index) => {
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
      title="编辑奖励"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeEditIncentiveDialog(emits)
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
              label="被奖励人"
              prop="userIdList"
              :rules="[
                {
                  required: true,
                  message: '请选择被奖励人',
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
              label="奖励原因"
              prop="awardItem"
              :rules="[
                {
                  required: true,
                  message: '请选择奖励原因',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.awardItem"
                placeholder="请选罚奖励原因"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['award_item']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="奖励金额"
              prop="awardSum"
              :rules="[
                {
                  required: true,
                  message: '请输入奖励金额',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.awardSum"
                v-number="2"
                placeholder="请输入奖励金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="备注"
              prop="remark"
              :rules="[
                {
                  required: false,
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
          <el-button @click="closeEditIncentiveDialog(emits)">取消</el-button>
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

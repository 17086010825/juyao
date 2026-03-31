<!--
 * @Description: 新增奖励
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-30 11:28:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 10:30:36
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as HistoryType from '@/views/personnel/incentive/history/types'
import { isLoading as loading } from '@/utils/http'
import { getTreeNodePath } from '@/utils/utils'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'
import useAddIncentiveDialog from '@/views/personnel/incentive/history/hook/useAddIncentiveDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 奖励id
  listId: {
    type: String,
    default: null,
  },
  // 版本号
  version: {
    type: Number,
    default: 0,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<HistoryType.InventiveDialogForm>({
  brokerWageAwardList: [],
})

const {
  init,
  inventiveDialog,
  initEnums,
  enumMap,
  submitForm,
  handleAdd,
  handleRemove,
  closeAddInventiveDialog,
} = useAddIncentiveDialog(props, formState)

const handleFormatUser = (result, index) => {
  console.log('🚀 ~ file: AddIncentiveDialog.vue:55 ~ result:', result)
  formState.brokerWageAwardList[index].userId = result.id
  formState.brokerWageAwardList[index].idCard = result.idCard
}

const handleUserReady = (tree, index) => {
  const treePath = getTreeNodePath(
    tree,
    formState.brokerWageAwardList[index].userId,
    'id',
  )
  formState.brokerWageAwardList[index].userIds = treePath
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
      fullscreen
      width="1160px"
      title="新增奖励"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeAddInventiveDialog(emits)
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
          <el-col :span="4">被奖励人</el-col>
          <el-col :span="4">身份证号</el-col>
          <el-col :span="4">奖励原因</el-col>
          <el-col :span="4">奖励金额</el-col>
          <el-col :span="5">备注</el-col>
          <el-col :span="3">操作</el-col>
        </el-row>
        <el-row
          v-for="(item, index) in formState.brokerWageAwardList"
          :key="index"
          class="row-list-item"
          :gutter="20"
        >
          <el-col :span="4">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'brokerWageAwardList.' + index + '.userIds'"
              :rules="[
                {
                  required: true,
                  message: '请选择奖励人',
                  trigger: 'change',
                },
              ]"
            >
              <PeopleSearch
                v-model="formState.brokerWageAwardList[index].userIds"
                has-format
                placeholder="请选择被奖励人"
                @format="handleFormatUser($event, index)"
                @ready="handleUserReady($event, index)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item
              label-width="0"
              :prop="'brokerWageAwardList.' + index + '.idCard'"
            >
              <el-input
                v-model="formState.brokerWageAwardList[index].idCard"
                disabled
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item
              label-width="0"
              :prop="'brokerWageAwardList.' + index + '.awardItem'"
              :rules="[
                {
                  required: true,
                  message: '请选择奖原因',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.brokerWageAwardList[index].awardItem"
                placeholder="请选择奖原因"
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
          <el-col :span="4">
            <el-form-item
              label-width="0"
              :prop="'brokerWageAwardList.' + index + '.awardSum'"
              :rules="[
                {
                  required: true,
                  message: '请输入奖励金额',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.brokerWageAwardList[index].awardSum"
                v-number="2"
                placeholder="请输入奖励金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item
              label-width="0"
              :prop="'brokerWageAwardList.' + index + '.remark'"
              :rules="[
                {
                  required: false,
                  message: '请输入备注信息',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.brokerWageAwardList[index].remark"
                type="text"
                show-word-limit
                maxlength="50"
                placeholder="请输入备注信息"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-button
              v-if="index === formState.brokerWageAwardList?.length - 1"
              type="success"
              circle
              @click="handleAdd"
              :icon="useRenderIcon('plus')"
            />
            <el-button
              v-if="index > 0"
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
          <el-button @click="closeAddInventiveDialog(emits)">取消</el-button>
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

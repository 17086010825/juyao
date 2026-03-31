<!--
 * @Description: 新增 罚款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 09:50:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 15:08:01
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as PenaltyType from '@/views/personnel/penalty/penaltyHistory/types'
import { isLoading as loading } from '@/utils/http'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'
import usePenaltyDialog from '@/views/personnel/penalty/penaltyHistory/hook/usePenaltyDialog'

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
const formState = reactive<PenaltyType.PenaltyDialogForm>({
  list: [],
})

const {
  init,
  penaltyDialog,
  enumMap,
  submitForm,
  handleAdd,
  handleRemove,
  closePenaltyDialog,
} = usePenaltyDialog(props, formState)

const handleFormatUser = (result, index) => {
  formState.list[index].userId = result.id
  formState.list[index].idCard = result.idCard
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
      title="新增罚款"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closePenaltyDialog(emits)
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
          <el-col :span="4">被罚款人</el-col>
          <el-col :span="4">身份证号</el-col>
          <el-col :span="3">罚款项目</el-col>
          <el-col :span="3">罚款金额</el-col>
          <el-col :span="4">交款方式</el-col>
          <el-col :span="3">备注</el-col>
          <el-col :span="3">操作</el-col>
        </el-row>
        <el-row
          v-for="(item, index) in formState.list"
          :key="index"
          class="row-list-item"
          :gutter="20"
        >
          <el-col :span="4">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'list.' + index + '.userIds'"
              :rules="[
                {
                  required: true,
                  message: '请选择被罚款人',
                  trigger: 'change',
                },
              ]"
            >
              <PeopleSearch
                v-model="formState.list[index].userIds"
                has-format
                placeholder="请选择被罚款人"
                @format="handleFormatUser($event, index)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label-width="0" :prop="'list.' + index + '.idCard'">
              <el-input v-model="formState.list[index].idCard" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.fineItem'"
              :rules="[
                {
                  required: true,
                  message: '请选择罚款项目',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.list[index].fineItem"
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
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.fineSum'"
              :rules="[
                {
                  required: true,
                  message: '请输入罚款金额',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.list[index].fineSum"
                v-number="2"
                placeholder="请输入罚款金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.paymentWay'"
              :rules="[
                {
                  required: true,
                  message: '请选择交款方式',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.list[index].paymentWay"
                placeholder="请选择交款方式"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['WageFinePaymentWayEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item
              label-width="0"
              :prop="'list.' + index + '.remark'"
              :rules="[
                {
                  required: false,
                  message: '请输入备注信息',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formState.list[index].remark"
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
              v-if="index === formState.list?.length - 1"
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
          <el-button @click="closePenaltyDialog(emits)">取消</el-button>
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

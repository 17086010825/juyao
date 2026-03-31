<!--
 * @Author: bowen
 * @Date: 2023-01-30 14:26:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-27 20:23:58
 * @Description: 租赁房-淘宝池
-->

<script setup lang="ts">
import type { ElMessage, FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useRentHouseFalltaobaoDialog from '@/views/backmanagement/config/base/hook/rentHouse/useRentHouseFalltaobaoDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } =
  useRentHouseFalltaobaoDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 模块类型
  moduleType: {
    type: String,
    required: true,
  },
  // 列表id
  listId: {
    type: String,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ConfigType.SecondHouseTaobaoPondForm>({
  // 本人or全员 不维护掉淘宝池
  isSelfOrAllInTaoBao: 0,
  // 掉落公盘天数
  downPublicDays: 120,
  // 公盘-提前提醒天数
  remindDownPublicDays: 5,
  // 掉落部门私池天数
  downDepartDays: 120,
  // 私池-提前提醒天数
  remindDownDepartDays: 0,
  // 掉落家族天数
  downFamilyDays: 7,
  // 掉落大区天数
  downRegionDays: 7,
  // 掉落公司天数
  downCompanyDays: 7,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      // 掉落部门私池天数需大于掉落公盘天数
      if (formState.downDepartDays < formState.downPublicDays) {
        return ElMessage.error('掉落部门私池天数需大于掉落公盘天数!')
      }
      console.log('params:', formState)
      saveConfig(props.listId, formState, emits)
    }
  })
}

onBeforeMount(async () => {
  await requestConfigInfo(props.moduleType)
  Object.assign(formState, configState.configInfo)
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      title="掉淘宝"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="140px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item label-width="50px">
          <el-radio-group v-model="formState.isSelfOrAllInTaoBao">
            <el-radio :label="0" size="large">本人不维护掉淘宝池</el-radio>
            <el-radio :label="1" size="large">全员不维护掉淘宝池</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-form-item label="掉落公盘天数" style="width: 50%">
            <el-input
              v-model.number="formState.downPublicDays"
              v-number="0"
              placeholder="请输入"
              style="width: 200px"
            >
              <template #append>天</template>
            </el-input>
          </el-form-item>
          <el-form-item label="提前提醒天数" style="width: 50%">
            <el-input
              v-model.number="formState.remindDownPublicDays"
              v-number="0"
              placeholder="请输入"
              style="width: 200px"
            >
              <template #append>天</template>
            </el-input>
          </el-form-item>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-form-item label="掉落部门私池天数" style="width: 50%">
            <el-input
              v-model.number="formState.downDepartDays"
              v-number.number="0"
              placeholder="请输入"
              style="width: 200px"
            >
              <template #append>天</template>
            </el-input>
          </el-form-item>
          <el-form-item label="提前提醒天数" style="width: 50%">
            <el-input
              v-model.number="formState.remindDownDepartDays"
              v-number="0"
              placeholder="请输入"
              style="width: 200px"
            >
              <template #append>天</template>
            </el-input>
          </el-form-item>
        </el-form-item>
        <el-form-item label="掉落家族天数">
          <el-input
            v-model.number="formState.downFamilyDays"
            v-number="0"
            placeholder="请输入"
            style="width: 200px"
          >
            <template #append>天</template>
          </el-input>
        </el-form-item>
        <el-form-item label="掉落大区天数">
          <el-input
            v-model.number="formState.downRegionDays"
            v-number="0"
            placeholder="请输入"
            style="width: 200px"
          >
            <template #append>天</template>
          </el-input>
        </el-form-item>
        <el-form-item label="掉落公司天数">
          <el-input
            v-model.number="formState.downCompanyDays"
            v-number="0"
            placeholder="请输入"
            style="width: 200px"
          >
            <template #append>天</template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.form-header {
  margin-bottom: 24px;
}
</style>

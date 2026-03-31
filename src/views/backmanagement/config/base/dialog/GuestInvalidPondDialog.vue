<!--
 * @Description:客源无效池配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-05 10:46:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 11:33:46
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useGuestInvalidPondDialog from '@/views/backmanagement/config/base/hook/useGuestInvalidPondDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeGuestInvalidPondDialog, requestConfigInfo, requestSaveGuestInvalidPondConfig } =
  useGuestInvalidPondDialog()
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
const formState = reactive<ConfigType.GuestInvalidPondForm>({
  // 掉落部门私池天数
  downDepartDays: null,
  // 掉落家族天数
  downFamilyDays: null,
  // 掉落大区天数
  downRegionDays: null,
  // 掉落公司天数
  downCompanyDays: null,
  // 无效池客源是否可以通话
  converseFlag: 0,
  // 无效池客源是否可以查看真实电话
  seeRealPhoneNumberFlag: 0,
  // 同一客源每天做多被通话(查看真实电话)次数
  numOfCalls: null
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      if (!formState.converseFlag && !formState.seeRealPhoneNumberFlag) {
        return ElMessage.error('请至少配置一项!')
      }
      console.log('formState::::', formState)
      requestSaveGuestInvalidPondConfig(props.listId, formState, emits)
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
    <el-dialog :model-value="true" draggable width="560px" title="客源无效池" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeGuestInvalidPondDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" label-width="140px" class="jy-form" :model="formState">
        <div class="form-header">
          <div class="header-line">
            <el-form-item prop="downDepartDays" label="掉落部门私池天数" :rules="[{ required: true, message: '请输入掉落部门私池天数' }]">
              <el-input v-model="formState.downDepartDays" v-number="0" placeholder="掉落部门私池天数" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>
            <el-form-item prop="downFamilyDays" label="掉落家族天数" :rules="[{ required: true, message: '请输入掉落家族天数' }]">
              <el-input v-model="formState.downFamilyDays" v-number="0" placeholder="掉落家族天数" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>
            <el-form-item prop="downRegionDays" label="掉落大区天数" :rules="[{ required: true, message: '请输入掉落大区天数' }]">
              <el-input v-model="formState.downRegionDays" v-number="0" placeholder="掉落大区天数" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>
            <el-form-item prop="downCompanyDays" label="掉落公司天数" :rules="[{ required: true, message: '请输入掉落公司天数' }]">
              <el-input v-model="formState.downCompanyDays" v-number="0" placeholder="掉落公司天数" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>
          </div>
        </div>

        <div class="header-line">
          <el-checkbox v-model="formState.converseFlag" label="无效池客源是否可以通话" size="large" :true-label="1"
            :false-label="0" />
          <el-checkbox v-model="formState.seeRealPhoneNumberFlag" label="淘无效池客源是否可以查看真实电话" size="large" :true-label="1"
            :false-label="0" />
          <el-form-item prop="numOfCalls" label="同一客源每天做多被通话(查看真实电话)次数"
            :rules="[{ required: formState.converseFlag || formState.seeRealPhoneNumberFlag, message: '请输入查看次数' }]"
            label-width="300">
            <el-input v-model="formState.numOfCalls" v-number="0" placeholder="请输入天数" style="width: 150px"
              :disabled="!formState.converseFlag && !formState.seeRealPhoneNumberFlag">
              <template #append>天</template>
            </el-input>
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeGuestInvalidPondDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.form-header {
  .header-line {
    border-bottom: 1px solid #e4e7ec;

    :deep(.el-form-item) {
      margin-bottom: 20px;
    }

    margin-bottom: 20px;
  }
}

:deep(.el-dialog__body) {
  padding-top: 0;
}
</style>
<!--
 * @Author: bowen
 * @Date: 2023-01-30 10:02:11
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-09 14:04:03
 * @Description: 租赁房-封盘
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useRentHouseSealingDialog from '@/views/backmanagement/config/base/hook/rentHouse/useRentHouseSealingDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeDialog, requestConfigInfo, saveConfig } = useRentHouseSealingDialog()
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
const formState = reactive<ConfigType.SecondSealingForm>({
  sealRoleConfigs: [],
  isCallAndSeeBlock: 0,
  isEdit: 0,
  isDepositAmount: 0,
  depositAmount: 0,
  sealExpireDayMax: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::>>>>>', formState)
      if (!formState.isDepositAmount) {
        formState.depositAmount = configState.configInfo?.depositAmount
      }
      saveConfig(props.listId, formState, emits)
    }
  })
}

const handleRemove = (index) => {
  formState.sealRoleConfigs.splice(index, 1)
}

const handleAddEmpty = () => {
  formState.sealRoleConfigs.push({
    roleId: null,
    roleName: null,
    max: null,
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
  if (!configState.configInfo?.sealRoleConfigs) {
    formState.sealRoleConfigs = []
  }
}

const init = async () => {
  await initEnums()
  await requestConfigInfo(props.moduleType)
  initForm()
}

const handleIsEditChange = (v) => {
  if (v === 1) {
    formState.isCallAndSeeBlock = 1
  }
}

const validateMin = (rule: any, value: any, callback: any) => {
  if (Number(value) <= 0) {
    callback(new Error('封盘到期天数最大值不能小于1天'))
  } else {
    callback()
  }
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog :model-value="true" draggable width="760px" title="封盘" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="150px" class="jy-form" :model="formState">
        <div class="form-header">
          <div class="header-line">
            <el-form-item prop="isCallAndSeeBlock" label-width="0px">
              <el-checkbox v-model="formState.isCallAndSeeBlock" :true-label="1" :false-label="0"
                label="封盘后维护人允许通话、查看电话和座栋号" size="large" />
            </el-form-item>
            <el-form-item prop="isEdit" label-width="0px">
              <el-checkbox v-model="formState.isEdit" :true-label="1" :false-label="0" label="封盘后维护人允许修改房源信息" size="large"
                @change="handleIsEditChange" />
            </el-form-item>
          </div>
          <div class="header-line">
            <el-form-item prop="checkList" label-width="0">
              <el-checkbox v-model="formState.isDepositAmount" :true-label="1" :false-label="0" label="是否收取封盘押金"
                size="large" />
              <el-popover placement="right" :width="400" trigger="hover">
                <template #reference>
                  <IconifyIconOffline icon="question-filled" class="iconify-question" />
                </template>
                <div class="pop-content-wrap">
                  <div class="pop-title">什么是封盘押金?</div>
                  <div class="pop-content">
                    申请封盘后需线下缴纳封盘押金，线上生成一条封盘收款单，封盘结束或取消后，封盘押金将在下次发放工资时，一同返还给经纪人，若封盘被举报，封盘押金将扣除，作为奖励，同下一次发放工资奖励给封盘举报人。
                  </div>
                </div>
              </el-popover>
            </el-form-item>
            <el-form-item prop="depositAmount" label="封盘押金金额">
              <el-input v-model="formState.depositAmount" v-number="0" placeholder="输入金额 > 0" style="width: 200px"
                :disabled="!formState.isDepositAmount">
                <template #append>元</template>
              </el-input>
            </el-form-item>
          </div>
          <div class="header-line">
            <el-form-item prop="sealExpireDayMax" label="封盘到期天数最大值"
              :rules="[{ validator: validateMin, trigger: 'blur' }]">
              <el-input v-model="formState.sealExpireDayMax" v-number="0" :min="1" placeholder="请输入" style="width: 200px">
                <template #append>天</template>
              </el-input>
            </el-form-item>
          </div>
          <el-row class="header-tip" :gutter="20">
            <el-col :span="18">
              <span>配置不同角色封盘总套数上限</span>
            </el-col>
            <el-col :span="5" :offset="1">
              <el-button type="primary" size="small" plain @click="handleAddEmpty">增 加</el-button>
            </el-col>
          </el-row>
        </div>
        <div class="form-content">
          <el-row class="content-bar" :gutter="20">
            <el-col :span="6">角色</el-col>
            <el-col :span="6">最大数量</el-col>
            <el-col :span="5" :offset="1">操作</el-col>
          </el-row>
          <el-row v-for="(item, index) in formState.sealRoleConfigs" :key="index" class="content-list" :gutter="20">
            <el-col :span="6">
              <el-form-item :key="index" label-width="0" :prop="'sealRoleConfigs.' + index + '.roleId'" :rules="[
                {
                  required: true,
                  message: '请选择角色',
                  trigger: 'change',
                },
              ]">
                <el-select v-model="formState.sealRoleConfigs[index].roleId" placeholder="请选择角色" class="jy-el-select">
                  <el-option v-if="index === 0" label="默认" :value="0" />
                  <template v-if="index > 0">
                    <el-option v-for="item in enumMap['RoleEnum']" :key="item.code" :label="item.label"
                      :value="item.code" />
                  </template>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label-width="0" :prop="'sealRoleConfigs.' + index + '.max'" :rules="[
                {
                  required: true,
                  message: '请输入最大数量',
                  trigger: 'blur',
                },
              ]">
                <el-input v-model="formState.sealRoleConfigs[index].max" v-number="0" placeholder="请输入最大数量" />
              </el-form-item>
            </el-col>

            <el-col :span="5" :offset="1">
              <el-button v-if="index > 0" type="danger" size="small" plain @click="handleRemove(index)">移 除</el-button>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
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
      margin-bottom: 10px;
    }

    margin-bottom: 10px;
  }

  .header-tip {
    font-weight: bold;
    padding-bottom: 16px;
  }
}

.form-content {
  .content-bar {
    margin-bottom: 10px;
    font-weight: bold;
  }

  .content-list {
    display: flex;
    align-items: baseline;
  }
}

.iconify-question {
  color: #ff9800;
  font-size: 1rem;
  position: relative;
  top: -8px;
}

.pop-content-wrap {
  .pop-title {
    font-weight: bold;
    padding-bottom: 4px;
  }

  .pop-content {
    padding-left: 16px;
    padding-bottom: 10px;
  }
}
</style>

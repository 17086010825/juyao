<!--
 * @Author: bowen
 * @Date: 2023-01-30 13:59:25
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 14:08:53
 * @Description: 二手-置顶
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseTopDialog from '@/views/backmanagement/config/base/hook/useSecondHouseTopDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseTopDialog()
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
const formState = reactive<ConfigType.SecondHouseTopForm>({
  topRoleConfigs: [],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::>>>>>', formState)
      saveConfig(props.listId, formState, emits)
    }
  })
}

const handleRemove = (index) => {
  formState.topRoleConfigs.splice(index, 1)
}

const handleAddEmpty = () => {
  formState.topRoleConfigs.push({
    roleId: null,
    roleName: null,
    num: null,
    days: null,
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
  if (!configState.configInfo?.topRoleConfigs) {
    formState.topRoleConfigs = []
  }
}

const init = async () => {
  await initEnums()
  await requestConfigInfo(props.moduleType)
  initForm()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      title="置顶"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-row class="header-tip" :gutter="20">
            <el-col :span="18">
              <span>配置不同角色可置顶房源的数量及置顶天数</span>
            </el-col>
            <el-col :span="5" :offset="1">
              <el-button type="primary" size="small" plain @click="handleAddEmpty">增 加</el-button>
            </el-col>
          </el-row>
        </div>
        <div class="form-content">
          <el-row class="content-bar" :gutter="20">
            <el-col :span="6">角色</el-col>
            <el-col :span="6">置顶数量</el-col>
            <el-col :span="6">置顶有效天数</el-col>
            <el-col :span="5" :offset="1">操作</el-col>
          </el-row>
          <el-row v-for="(item, index) in formState.topRoleConfigs" :key="index" class="content-list" :gutter="20">
            <el-col :span="6">
              <el-form-item
                :key="index"
                label-width="0"
                :prop="'topRoleConfigs.' + index + '.roleId'"
                :rules="[
                  {
                    required: true,
                    message: '请选择角色',
                    trigger: 'change',
                  },
                ]"
              >
                <el-select
                  v-model="formState.topRoleConfigs[index].roleId"
                  placeholder="请选择角色"
                  class="jy-el-select"
                >
                  <el-option v-if="index === 0" label="默认" :value="0" />
                  <template v-if="index > 0">
                    <el-option
                      v-for="item in enumMap['RoleEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </template>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                label-width="0"
                :prop="'topRoleConfigs.' + index + '.num'"
                :rules="[
                  {
                    required: true,
                    message: '请输入最大数量',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.topRoleConfigs[index].num" v-number="0" placeholder="请输入最大数量" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                label-width="0"
                :prop="'topRoleConfigs.' + index + '.days'"
                :rules="[
                  {
                    required: true,
                    message: '请输入最大数量',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.topRoleConfigs[index].days" v-number="0" placeholder="请输入最大数量" />
              </el-form-item>
            </el-col>
            <el-col :span="5" :offset="1">
              <el-button v-if="index > 0" type="danger" size="small" plain @click="handleRemove(index)"
                >移 除</el-button
              >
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
</style>

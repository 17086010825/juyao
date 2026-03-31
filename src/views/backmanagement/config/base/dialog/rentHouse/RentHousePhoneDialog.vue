<!--
 * @Author: bowen
 * @Date: 2023-01-30 08:59:27
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 09:38:18
 * @Description: 租赁房-可拨打电话限制
-->

<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useRentHousePhoneDialog from '@/views/backmanagement/config/base/hook/rentHouse/useRentHousePhoneDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeDialog, requestConfigInfo, saveConfig } = useRentHousePhoneDialog()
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
const formState = reactive<ConfigType.SecondCallForm>({
  callConfigs: [],
  upholdMax: 0,
  taoBaoMax: 0,
  postponeMax: 0,
  meSaleMax: 0,
})
const activeTab = ref('0')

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
  formState.callConfigs.splice(index, 1)
}

const handleAddEmpty = () => {
  formState.callConfigs.push({
    roleId: null,
    roleName: null,
    max: null,
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
  if (!configState.configInfo?.callConfigs) {
    formState.callConfigs = []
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
    <el-dialog :model-value="true" draggable width="760px" title="通话量限制" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="320px" class="jy-form" :model="formState">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="经纪人拨打量" name="0">
            <div class="form-header">
              <el-row class="header-tip" :gutter="20">
                <el-col :span="18">
                  <span>配置不同角色每日可拨打房源电话的数量</span>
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
              <el-row v-for="(item, index) in formState.callConfigs" :key="index" class="content-list" :gutter="20">
                <el-col :span="6">
                  <el-form-item :key="index" label-width="0" :prop="'callConfigs.' + index + '.roleId'" :rules="[
                    {
                      required: true,
                      message: '请选择角色',
                      trigger: 'change',
                    },
                  ]">
                    <el-select v-model="formState.callConfigs[index].roleId" placeholder="请选择角色" class="jy-el-select">
                      <el-option v-if="index === 0" label="默认" value="0" />
                      <template v-if="index > 0">
                        <el-option v-for="item in enumMap['RoleEnum']" :key="item.code" :label="item.label"
                          :value="item.code" />
                      </template>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label-width="0" :prop="'callConfigs.' + index + '.max'" :rules="[
                    {
                      required: true,
                      message: '请输入最大数量',
                      trigger: 'blur',
                    },
                  ]">
                    <el-input v-model="formState.callConfigs[index].max" v-number="0" placeholder="请输入最大数量" />
                  </el-form-item>
                </el-col>

                <el-col :span="5" :offset="1">
                  <el-button v-if="index > 0" type="danger" size="small" plain @click="handleRemove(index)">移
                    除</el-button>
                </el-col>
              </el-row>
            </div>
          </el-tab-pane>
          <el-tab-pane label="业主防骚扰量" name="1">
            <div class="form-header">
              <div class="header-line">
                <el-form-item prop="upholdMax" label="维护中房源业主防骚扰电话量最大值">
                  <el-input v-model="formState.upholdMax" v-number="0" placeholder="请输入" style="width: 200px">
                    <template #append>天/通</template>
                  </el-input>
                </el-form-item>
              </div>
              <div class="header-line">
                <el-form-item prop="taoBaoMax" label="淘宝池房源-业主防骚扰电话量最大值">
                  <el-input v-model="formState.taoBaoMax" v-number="0" placeholder="请输入" style="width: 200px">
                    <template #append>通</template>
                  </el-input>
                </el-form-item>
              </div>
              <div class="header-line">
                <el-form-item prop="postponeMax" label="已暂缓、已撤单、他售业主防骚扰电话量最大值">
                  <el-input v-model="formState.postponeMax" v-number="0" placeholder="请输入" style="width: 200px">
                    <template #append>通</template>
                  </el-input>
                </el-form-item>
              </div>
              <div class="header-line">
                <el-form-item prop="meSaleMax" label="我售房源-业主防骚扰电话量最大值">
                  <el-input v-model="formState.meSaleMax" v-number="0" placeholder="请输入" style="width: 200px">
                    <template #append>通</template>
                  </el-input>
                </el-form-item>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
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

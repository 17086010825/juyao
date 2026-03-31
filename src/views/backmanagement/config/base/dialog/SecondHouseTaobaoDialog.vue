<!--
 * @Author: bowen
 * @Date: 2023-01-29 15:09:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 08:29:43
 * @Description: 二手-淘宝量
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseTaobaoDialog from '@/views/backmanagement/config/base/hook/useSecondHouseTaobaoDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseTaobaoDialog()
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
const formState = reactive<ConfigType.SecondTaobaoForm>({
  detailList: [],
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
  formState.detailList.splice(index, 1)
}

const handleAddEmpty = () => {
  formState.detailList.push({
    roleId: null,
    roleName: null,
    max: null,
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
  if (!configState.configInfo?.detailList) {
    formState.detailList = []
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
      title="淘宝量"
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
              <span>配置不同角色每日可淘宝的数量</span>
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
          <el-row v-for="(item, index) in formState.detailList" :key="index" class="content-list" :gutter="20">
            <el-col :span="6">
              <el-form-item
                :key="index"
                label-width="0"
                :prop="'detailList.' + index + '.roleId'"
                :rules="[
                  {
                    required: true,
                    message: '请选择角色',
                    trigger: 'change',
                  },
                ]"
              >
                <el-select v-model="formState.detailList[index].roleId" placeholder="请选择角色" class="jy-el-select">
                  <el-option v-if="index === 0" label="默认" value="0" />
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
                :prop="'detailList.' + index + '.max'"
                :rules="[
                  {
                    required: true,
                    message: '请输入最大数量',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.detailList[index].max" v-number="0" placeholder="请输入最大数量" />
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

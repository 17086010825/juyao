<!--
 * @Description: 基础配置-资源配置（二手）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-17 17:26:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-18 11:31:51
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\dialog\SecondAssetsConfigDialog.vue
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondAssetsConfigDialog from '@/views/backmanagement/config/base/hook/useSecondAssetsConfigDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeSecondAssetsConfigDialog, requestConfigInfo, requestSaveAssetsConfig } =
  useSecondAssetsConfigDialog()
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
const formState = reactive<ConfigType.SecondAssetsConfigForm>({
  isPublic: 0,
  isPrivate: 0,
  checkList: [],
  detailList: [] as ConfigType.DetailList[],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      formState.isPublic = formState.checkList.includes(1) ? 1 : 0
      formState.isPrivate = formState.checkList.includes(2) ? 1 : 0

      // 未开启公盘
      if (!formState.checkList.includes(1)) {
        formState.detailList.forEach((v) => {
          // 默认类型,重置默认值
          if (v.roleId === '0') {
            v.publicMax = 99999999
          } else {
            v.publicMax = null
          }
        })
      }

      // 未开启私盘
      if (!formState.checkList.includes(2)) {
        formState.detailList.forEach((v) => {
          // 默认类型,重置默认值
          if (v.roleId === '0') {
            v.privateMax = 99999999
          } else {
            v.privateMax = null
          }
        })
      }

      console.log('params::::>>>>>', formState)
      requestSaveAssetsConfig(props.listId, formState, emits)
    }
  })
}

// 禁用最大公盘输入框
const isPublicMaxDisabled = computed(() => {
  return !formState.checkList.includes(1)
})

// 禁用最大私盘输入框
const isPrivateMaxDisabled = computed(() => {
  return !formState.checkList.includes(2)
})

const handleRemove = (index) => {
  formState.detailList.splice(index, 1)
}

const handleAddEmpty = () => {
  formState.detailList.push({
    roleId: null,
    publicMax: null,
    privateMax: null,
  })
}

const initForm = () => {
  const checkList = []
  Object.assign(formState, configState.configInfo)

  // 开启公盘
  if (formState.isPublic === 1) {
    checkList.push(1)
  }

  // 开启私盘
  if (formState.isPrivate === 1) {
    checkList.push(2)
  }
  formState.checkList = checkList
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
      title="资源配置"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSecondAssetsConfigDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <div class="form-header">
          <div class="header-line">
            <el-form-item
              prop="checkList"
              label-width="0"
              :rules="[
                {
                  required: true,
                  message: '请至少选择一个公盘或私盘!',
                  trigger: 'change',
                },
              ]"
            >
              <el-checkbox-group v-model="formState.checkList">
                <el-checkbox :label="1">开启公盘</el-checkbox>
                <el-checkbox :label="2">开启私盘</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </div>
          <el-row class="header-tip" :gutter="20">
            <el-col :span="18">
              <span>配置不同角色可维护公盘或私盘房源的数量</span>
            </el-col>
            <el-col :span="5" :offset="1">
              <el-button type="primary" size="small" plain @click="handleAddEmpty">增 加</el-button>
            </el-col>
          </el-row>
        </div>
        <div class="form-content">
          <el-row class="content-bar" :gutter="20">
            <el-col :span="6">角色</el-col>
            <el-col :span="6">公盘最大数量</el-col>
            <el-col :span="6">私盘最大数量</el-col>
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
                :prop="'detailList.' + index + '.publicMax'"
                :rules="[
                  {
                    required: formState.checkList.includes(1),
                    message: '请输入公盘最大数量',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input
                  v-model="formState.detailList[index].publicMax"
                  v-number="0"
                  placeholder="请输入公盘最大数量"
                  :disabled="isPublicMaxDisabled"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                label-width="0"
                :prop="'detailList.' + index + '.privateMax'"
                :rules="[
                  {
                    required: formState.checkList.includes(2),
                    message: '请输入私盘最大数量',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input
                  v-model="formState.detailList[index].privateMax"
                  v-number="0"
                  placeholder="请输入公盘最大数量"
                  :disabled="isPrivateMaxDisabled"
                />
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
          <el-button @click="closeSecondAssetsConfigDialog(emits)">取消</el-button>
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

<!--
 * @Description: 基础配置-议价（二手）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-18 13:51:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-18 15:48:40
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\dialog\SecondBargainConfigDialog.vue
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondBargainConfigDialog from '@/views/backmanagement/config/base/hook/useSecondBargainConfigDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeSecondBargainConfigDialog, requestConfigInfo, requestSaveBargainConfig } =
  useSecondBargainConfigDialog()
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

// 禁用开启下调议价
const isDownPercentageMinDisabled = computed(() => {
  let isDisabled = false

  // 未开启议价时，禁用
  if (!formState.isOpen) {
    isDisabled = true
  }

  // 已开启议价，但是未开启下调议价，禁用
  if (!formState.isOpenDown) {
    isDisabled = true
  }
  return isDisabled
})

// 禁用 开启上调议价
const isUpPercentageMinDisabled = computed(() => {
  let isDisabled = false

  // 未开启议价时，禁用
  if (!formState.isOpen) {
    isDisabled = true
  }

  // 已开议价，但是未开启上调议价，禁用
  if (!formState.isOpenUp) {
    isDisabled = true
  }
  return isDisabled
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<ConfigType.SecondBargainConfigForm>({
  // 开启议价功能
  isOpen: false,
  // 开启降价房通知
  isReducedPriceHouse: false,
  // 开启下调议价
  isOpenDown: false,
  // 设置最低议价百分比
  downPercentageMin: 0,
  // 开启上调议价
  isOpenUp: false,
  // 设置最高议价百分比
  upPercentageMin: 0,
  // 议价人可不受限制上调、下调底价及售价
  isDickerNoRestrict: false,
  // 维护人可不受限制上调、下调底价及售价
  isUploaderNoRestrict: false,
  // 封盘人可不受限制上调、下调底价及售价
  isSealerNoRestrict: false,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      let params = {} as any
      // 未开启议价功能,恢复默认数据
      if (!formState.isOpen) {
        params = {
          // 开启议价功能
          isOpen: 0,
          // 开启降价房通知
          isReducedPriceHouse: 0,
          // 开启下调议价
          isOpenDown: 0,
          // 设置最低议价百分比
          downPercentageMin: 0,
          // 开启上调议价
          isOpenUp: 0,
          // 设置最高议价百分比
          upPercentageMin: 0,
          // 议价人可不受限制上调、下调底价及售价
          isDickerNoRestrict: 0,
          // 维护人可不受限制上调、下调底价及售价
          isUploaderNoRestrict: 0,
          // 封盘人可不受限制上调、下调底价及售价
          isSealerNoRestrict: 0,
        }
      } else {
        params = {
          // 开启议价功能
          isOpen: formState.isOpen ? 1 : 0,
          // 开启降价房通知
          isReducedPriceHouse: formState.isReducedPriceHouse ? 1 : 0,
          // 开启下调议价
          isOpenDown: formState.isOpenDown ? 1 : 0,
          // 设置最低议价百分比
          downPercentageMin: formState.isOpenDown ? formState.downPercentageMin : 0,
          // 开启上调议价
          isOpenUp: formState.isOpenUp ? 1 : 0,
          // 设置最高议价百分比
          upPercentageMin: formState.isOpenUp ? formState.upPercentageMin : 0,
          // 议价人可不受限制上调、下调底价及售价
          isDickerNoRestrict: formState.isDickerNoRestrict ? 1 : 0,
          // 维护人可不受限制上调、下调底价及售价
          isUploaderNoRestrict: formState.isUploaderNoRestrict ? 1 : 0,
          // 封盘人可不受限制上调、下调底价及售价
          isSealerNoRestrict: formState.isSealerNoRestrict ? 1 : 0,
        }

        // 提交前校验最高议价百分比
        if (params.isOpenUp && params.upPercentageMin > 100) {
          return ElMessage.error('最高议价百分比不能超过100%')
        }

        // 提交前校验最低议价百分比
        if (params.isOpenDown && params.downPercentageMin > 100) {
          return ElMessage.error('最低议价百分比不能超过100%')
        }

        // 开启下调议价和开启上调议价至少选择一个
        if (!params.isOpenDown && !params.isOpenUp) {
          return ElMessage.error('开启下调议价和开启上调议价至少选择一个')
        }
      }

      console.log('params::::>>>>>', params)
      requestSaveBargainConfig(props.listId, params, emits)
    }
  })
}

const initForm = () => {
  // 开启议价功能
  formState.isOpen = configState.configInfo?.isOpen === 1

  // 开启降价房通知
  formState.isReducedPriceHouse = configState.configInfo?.isReducedPriceHouse === 1

  // 开启下调议价
  formState.isOpenDown = configState.configInfo?.isOpenDown === 1

  // 设置最低议价百分比
  formState.downPercentageMin = configState.configInfo?.downPercentageMin

  // 开启上调议价
  formState.isOpenUp = configState.configInfo?.isOpenUp === 1

  // 设置最高议价百分比
  formState.upPercentageMin = configState.configInfo?.upPercentageMin

  // 议价人可不受限制上调、下调底价及售价
  formState.isDickerNoRestrict = configState.configInfo?.isDickerNoRestrict === 1

  // 维护人可不受限制上调、下调底价及售价
  formState.isUploaderNoRestrict = configState.configInfo?.isUploaderNoRestrict === 1

  // 封盘人可不受限制上调、下调底价及售价
  formState.isSealerNoRestrict = configState.configInfo?.isSealerNoRestrict === 1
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
      width="560px"
      title="议价配置"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSecondBargainConfigDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="140px" class="jy-form" :model="formState">
        <div class="form-header">
          <div class="header-line">
            <el-form-item prop="checkList" label-width="0">
              <el-checkbox v-model="formState.isOpen" label="开启议价功能" size="large" />
              <el-checkbox
                v-model="formState.isReducedPriceHouse"
                label="开启降价房通知"
                size="large"
                :disabled="!formState.isOpen"
              />
              <el-popover placement="right" :width="400" trigger="hover">
                <template #reference>
                  <IconifyIconOffline icon="question-filled" class="iconify-question" />
                </template>
                <div class="pop-content-wrap">
                  <div class="pop-title">什么是降价房?</div>
                  <div class="pop-content">降价房为议价审核通过的房源</div>
                  <div class="pop-title">什么是降价房通知?</div>
                  <div class="pop-content">
                    降价房通知在每天八点钟更新，更新内容是昨日0点-24点，该用户数据权限内降价的房源
                  </div>
                </div>
              </el-popover>
            </el-form-item>
          </div>
          <div class="header-line">
            <el-checkbox
              v-model="formState.isOpenDown"
              label="开启下调议价"
              size="large"
              :disabled="!formState.isOpen"
            />
            <el-form-item prop="downPercentageMin" label="设置最低议价百分比">
              <el-input
                v-model="formState.downPercentageMin"
                v-number="0"
                placeholder="请输入设置最低议价百分比"
                style="width: 200px"
                :disabled="isDownPercentageMinDisabled"
              >
                <template #append>%</template>
              </el-input>
            </el-form-item>
          </div>
          <div class="header-line">
            <el-checkbox v-model="formState.isOpenUp" label="开启上调议价" size="large" :disabled="!formState.isOpen" />
            <el-form-item prop="upPercentageMin" label="设置最高议价百分比">
              <el-input
                v-model="formState.upPercentageMin"
                v-number="0"
                placeholder="请输入设置最高议价百分比"
                style="width: 200px"
                :disabled="isUpPercentageMinDisabled"
              >
                <template #append>%</template>
              </el-input>
            </el-form-item>
          </div>
        </div>
        <div class="form-content">
          <el-row class="content-bar" :gutter="20">
            <el-col :span="24">
              <el-checkbox
                v-model="formState.isDickerNoRestrict"
                label="议价人可不受限制上调、下调底价及售价"
                size="large"
                :disabled="!formState.isOpen"
              />
            </el-col>
            <el-col :span="24">
              <el-checkbox
                v-model="formState.isUploaderNoRestrict"
                label="维护人可不受限制上调、下调底价及售价"
                size="large"
                :disabled="!formState.isOpen"
              />
            </el-col>
            <el-col :span="24">
              <el-checkbox
                v-model="formState.isSealerNoRestrict"
                label="封盘人可不受限制上调、下调底价及售价"
                size="large"
                :disabled="!formState.isOpen"
              />
            </el-col>
          </el-row>
        </div>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeSecondBargainConfigDialog(emits)">取消</el-button>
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

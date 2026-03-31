
<!-- 二手交易-分成比例 -->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useShareProportionDialog from '@/views/backmanagement/config/base/hook/trade/secondHand/useShareProportionDialog'
import { isLoading as loading } from '@/utils/http'

const { configState,  closeDialog, requestConfigInfo, saveConfig } = useShareProportionDialog()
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
const activeTab = ref(1)
const tabList = ref([
  { code: 1, label: '二手房交易' },
  { code: 2, label: '租赁交易' },
])
const contentList=ref([])

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::>>>>>', formState)
      saveConfig(props.listId, formState, emits)
    }
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
  formState.secondProportions = configState.configInfo.secondProportions
  formState.leaseProportions = configState.configInfo.leaseProportions
  contentList.value= configState.configInfo.secondProportions
}


const init = async () => {
  await requestConfigInfo(props.moduleType)
  initForm()
}

watch(() => activeTab.value, (nVal) => {
  if (nVal === 1) {
    contentList.value = configState.configInfo.secondProportions
  } else if (nVal === 2) {
    contentList.value = configState.configInfo.leaseProportions
  }
})

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog :model-value="true" draggable width="760px" title="分成比例设置" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="320px" class="jy-form" :model="formState">
        <el-tabs v-model="activeTab">
          <el-tab-pane v-for="item in tabList" :label="item.label" :name="item.code">
            <div class="form-content" v-if="activeTab === item.code">
              <el-row class="content-bar" :gutter="20">
                <el-col :span="6">分成人角色</el-col>
                <el-col :span="6">默认分成比例</el-col>
                <el-col :span="6">是否开启</el-col>
                <el-col :span="6">是否允许纠错</el-col>
              </el-row>
              <el-row class="content-bar" :gutter="20" v-for="(item,index) in contentList">
                 <el-col :span="6">{{ item.sharePropName }}</el-col>
                  <el-col :span="6">
                    <el-input v-model="formState.callConfigs[index].scale">
                      <template #append>%</template>  
                    </el-input>
                  </el-col>
                  <el-col :span="6">
                    <el-switch
                      v-model="item.isOpen"
                      :active-value="1"
                      :inactive-value="0"
                      class="ml-2"
                      style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                    />
                  </el-col>
                  <el-col :span="6">
                    <el-switch
                      v-model="item.flagError"
                      :active-value="1"
                      :inactive-value="0"
                      class="ml-2"
                      style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                    />
                  </el-col>
                </el-row>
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

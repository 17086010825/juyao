<!--
 * @Description: 发起合作 TODO:改个名字吧
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-22 16:00:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-14 15:41:59
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { isLoading as loading } from '@/utils/http'
import TextItem from '@/components/TextItem/TextItem.vue'
import usePartnerDIalog from '@/views/customer/source/management/hook/newDetail/usePartnerDIalog'

const {
  partnerDialog,
  initEnums,
  enumMap,
  requestCooperateInfo,
  requestCooperateDetailInfo,
  requestSavePartner,
  requestUpdatePartner,
  closePartnerDialog,
} = usePartnerDIalog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 合作客id
  cooperateId: {
    type: String,
    default: null,
  },
  // 版本号
  version: {
    type: Number,
    default: 0,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 类型
  type: {
    type: String as PropType<'add' | 'edit'>,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.PartnerDialogForm>({
  guestId: props.guestId,
  achievementRatio: null,
  receiverType: null,
  checkedReceiverIds: [],
  receiverIds: [],
  remark: null,
  version: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      // 发起合作
      if (props.type === 'add') {
        if (formState.checkedReceiverIds?.length === 0) {
          ElMessage.error('请选择邀请人员或部门!')
          return false
        }
        requestSavePartner(formState, emits)
      }

      // 编辑合作信息
      if (props.type === 'edit') {
        const params = {
          id: props.cooperateId,
          version: props.version,
          achievementRatio: formState.achievementRatio,
          remark: formState.remark,
        }
        console.log('params::::', params)
        requestUpdatePartner(params, emits)
      }
    }
  })
}

const handleResetReceiverIds = () => {
  formState.checkedReceiverIds = []
}

const initFormState = async () => {
  await requestCooperateDetailInfo(props.cooperateId)
  const basicData = partnerDialog.cooperateData || {}
  // 自留业绩比例
  formState.achievementRatio = basicData.achievementRatio
  // 邀请留言
  formState.remark = basicData.remark
  // 版本号
  formState.version = basicData.version
}

watch(
  () => formState.checkedReceiverIds,
  (nVal) => {
    formState.receiverIds = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)

watch(
  () => formState.achievementRatio,
  (nVal) => {
    if (Number(formState.achievementRatio) > Number(partnerDialog.achievementRatioMax)) {
      formState.achievementRatio = partnerDialog.achievementRatioMax
    }
  }
)

// 客源+需求信息
const guestInfo = computed(() => {
  return partnerDialog.guestInfo || {}
})

const init = () => {
  initEnums()

  // 发起合作
  if (props.type === 'add') {
    requestCooperateInfo(props.guestId)
  }

  // 编辑
  if (props.type === 'edit') {
    initFormState()
  }
}
init()
</script>

<template>
  <div class="partner-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      width="660px"
      title="发起合作"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closePartnerDialog(emits)
        }
      "
    >
      <div class="header">
        <div class="header-title">合作客源</div>
        <div class="header-content">
          <div class="demand-info">
            <span class="demand-info-user">{{ guestInfo.guestName || '-' }}</span>
          </div>
          <div v-for="item in guestInfo.details" :key="item.id" class="describe">
            <text-item :label="item.demandTypeName">
              <span>{{ item.demandDetails || '-' }}</span>
              <span v-if="item.demandDetails" class="demand-info-score">({{ item.demandScoreName || '' }})</span>
            </text-item>
          </div>
        </div>
      </div>
      <div class="content">
        <el-form ref="ruleFormRef" status-icon label-width="110px" class="jy-form" :model="formState">
          <el-form-item
            label="自留业绩比例"
            prop="achievementRatio"
            :rules="[
              {
                required: true,
                message: '请输入自留业绩比例',
                trigger: 'change',
              },
            ]"
          >
            <div class="input-tip-wrap">
              <el-input
                v-model="formState.achievementRatio"
                v-number
                :placeholder="`自留业绩比例,最大不能超过${partnerDialog.achievementRatioMax}%`"
                style="width: 300px"
              >
                <template #append>%</template>
              </el-input>
              <span class="jy-font-color-red">此比例是交易整单的比例</span>
            </div>
          </el-form-item>
          <!-- 仅发起合作时展示 -->
          <el-form-item v-if="props.type === 'add'" label="邀请对象" class="mix-wrap">
            <el-form-item
              prop="receiverType"
              :rules="[
                {
                  required: true,
                  message: '请选择邀请对象',
                  trigger: 'change',
                },
              ]"
            >
              <el-radio-group v-model="formState.receiverType" @change="handleResetReceiverIds">
                <el-radio :label="1">指定人</el-radio>
                <el-radio :label="2">指定部门</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item prop="checkedReceiverIds">
              <!-- 选择人员  -->
              <template v-if="formState.receiverType === 1">
                <PeopleSearch
                  ref="peopleSearchRef"
                  v-model="formState.checkedReceiverIds"
                  input-width="410px"
                  multiple
                />
              </template>
              <!-- 选择部门 -->
              <template v-if="formState.receiverType === 2">
                <DeptSearch ref="deptSearchRef" v-model="formState.checkedReceiverIds" input-width="410px" multiple />
              </template>
            </el-form-item>
          </el-form-item>
          <el-form-item
            label="邀请留言"
            prop="remark"
            :rules="[
              {
                required: false,
                min: 1,
                max: 1000,
                trigger: 'change',
                message: '1~1000个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.remark"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 4 }"
              show-word-limit
              maxlength="1000"
              placeholder="向被邀请的经纪人介绍一下客户，提高合作成功率。"
              style="width: 100%"
            />
          </el-form-item>
        </el-form>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closePartnerDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.partner-dialog-container {
  .header {
    padding-bottom: 10px;
    .header-title {
      padding-bottom: 10px;
      font-weight: bold;
    }
    .header-content {
      padding: 16px 16px 6px;
      background: #f0f1f2;
      .demand-info {
        padding-bottom: 8px;
        .demand-info-user {
          font-size: 16px;
          font-weight: bold;
          padding-right: 8px;
        }
        .demand-info-label {
          color: #b6babf;
        }
      }
      .describe {
        padding-left: 16px;
      }
    }
  }
  .demand-info-score {
    color: #1aa259;
    font-weight: bold;
    padding-left: 10px;
  }
  .input-tip-wrap {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  :deep(.el-dialog__body) {
    padding-top: 10px;
    padding-bottom: 10px;
  }
  :deep(.text-item) {
    .label {
      font-size: 14px;
      min-width: inherit;
    }
  }
  :deep(.mix-wrap .el-form-item__content) {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    width: 100%;
  }
}
</style>

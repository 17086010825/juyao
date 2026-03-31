<!--
 * @Description: 带看记录 买二手-添反馈
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-29 11:06:53
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 13:57:16
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/take/types'
import useWriteSecondFeedbackDialog from '@/views/customer/source/take/hook/useWriteSecondFeedbackDialog'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  // 版本号
  version: {
    type: Number,
    required: true,
  },
  // 带看id
  lookId: {
    type: String,
    required: true,
  },
  // 房源id
  houseId: {
    type: String,
    required: true,
  },
})
const emits = defineEmits(['close', 'submit'])
const { writeFeedbackState, getSecondHouseDetail, closeWriteSecondFeedbackDialog, requestSubmitFeedback } =
  useWriteSecondFeedbackDialog()
const coverUrl = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.WriteSecondFeedbackForm>({
  id: null,
  version: 0,
  houseId: null,
  lookRemark: null,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      requestSubmitFeedback(formState, emits)
    }
  })
}

const initParams = () => {
  writeFeedbackState.search.houseId = props.houseId
  formState.id = props.lookId
  formState.version = props.version
  formState.houseId = props.houseId
}

const init = () => {
  initParams()
  getSecondHouseDetail(props.houseId)
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="写房评"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeWriteSecondFeedbackDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item label="房源信息">
          <div class="list-card">
            <el-image
              style="width: 140px; height: 105px"
              :src="writeFeedbackState.basicData?.coverUrl || coverUrl"
              fit="cover"
            />
            <div class="card-info">
              <div class="title-wrap">
                <span class="title">{{ writeFeedbackState.basicData?.title }}</span>
                <span class="sub-title">{{ writeFeedbackState.basicData?.score || '' }}</span>
              </div>
              <div class="des">
                <span class="des-info">{{ writeFeedbackState.basicData?.roomType || '-' }}</span>
                <span class="des-info">{{ writeFeedbackState.basicData?.area || '' }}㎡</span>
              </div>
              <div class="des">{{ writeFeedbackState.basicData?.address || '' }}</div>
              <div class="num-wrap">
                <span class="total">{{ writeFeedbackState.basicData?.total || '-' }}万</span>
                <span class="interval">{{ writeFeedbackState.basicData?.average || '' }}元/㎡</span>
              </div>
            </div>
          </div>
        </el-form-item>

        <el-form-item
          label="反馈内容"
          prop="lookRemark"
          :rules="[
            {
              required: true,
              trigger: 'blur',
              message: '请填写反馈内容',
            },
            {
              min: 1,
              max: 1000,
              trigger: 'change',
              message: '1~1000个字符',
            },
          ]"
        >
          <el-input
            v-model="formState.lookRemark"
            type="textarea"
            :autosize="{ minRows: 3, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请填写反馈内容"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeWriteSecondFeedbackDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.list-card {
  display: flex;
  gap: 14px;
  min-width: 380px;
  margin-bottom: 15px;
  .card-info {
    .title-wrap {
      display: flex;
      height: 26px;
      .title {
        font-size: 16px;
        font-weight: 600;
        color: #252525;
      }
      .sub-title {
        padding-left: 10px;
        font-size: 14px;
        color: #f44336;
        font-weight: bold;
      }
    }
    .des {
      height: 26px;
      color: #b6babf;
      .des-info {
        padding-right: 10px;
      }
    }
    .num-wrap {
      .total {
        color: #fc3d4b;
        font-weight: bold;
      }
      .interval {
        padding-left: 10px;
      }
    }
    .operator-wrap {
      display: flex;
    }
  }
}
</style>

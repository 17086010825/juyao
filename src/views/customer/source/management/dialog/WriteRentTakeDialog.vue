<!--
 * @Description: 租房-录带看
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 14:19:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 18:09:57
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import dayjs from 'dayjs'
import useDialog from '@/hook/useDialog'
import useWriteRentTakeDialog from '@/views/customer/source/management/hook/rentDetail/useWriteRentTakeDialog'
import CheckRentHouseDialog from '@/views/customer/source/management/dialog/CheckRentHouseDialog.vue'
// import CheckSecondHouseDialog from '@/views/customer/source/management/dialog/CheckSecondHouseDialog.vue'
import { isLoading as loading } from '@/utils/http'
import useUpload from '@/hook/useUpload'

const { token, action } = useUpload()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const { getDetail, writeTakeState, closeWriteRentTakeDialog, requestSaveWriteTake, getRentHouseDetail } =
  useWriteRentTakeDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 约看id
  bookedId: {
    type: String,
    default: null,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 房源id
  houseId: {
    type: String,
    default: null,
  },
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
  // 客源电话
  guestTel: {
    type: String,
    required: true,
  },
  // 客源名称
  guestName: {
    type: String,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.RentWriteTakeForm>({
  // 约看id(约看记录中-录带看)
  id: null,
  // 客源id
  guestId: null,
  // 需求id
  demandId: null,
  // 房源id
  houseId: null,
  // 带看时间
  lookTime: null,
  // 带看反馈
  lookRemark: null,
  // 带看凭证
  lookUrl: [],
  // lookUrls: [],
  // 设备来源 0:手机 1:pc
  optSourceType: 1,
})

// 可选的最后日期，之后的日期、时间、分钟禁选(往后一分钟为了能点击当前时间)
const disabledDateTime = dayjs().add(1, 'minute').format('YYYY-MM-DD HH:mm:ss')

// 禁选日期
const disabledDate = (time: Date) => {
  return time.getTime() > new Date(disabledDateTime).getTime()
}

// 禁选小时：如果当前选择的日期和被禁选的日期为同一天，则进行小时的禁用
const disabledHour = () => {
  if (
    disabledDateTime &&
    dayjs(formState.lookTime).format('YYYY-MM-DD') == dayjs(disabledDateTime).format('YYYY-MM-DD')
  ) {
    return Array.from({ length: 24 - dayjs(disabledDateTime).hour() }, (v, i) => i + 1 + dayjs(disabledDateTime).hour())
  } else {
    return []
  }
}

// 禁选分钟：如果当前选择的日期和时间，和被禁选的日期和时间为同一天同一小时，则进行分钟的禁用
const disabledMinute = () => {
  if (
    disabledDateTime &&
    dayjs(formState.lookTime).format('YYYY-MM-DD HH') == dayjs(disabledDateTime).format('YYYY-MM-DD HH')
  ) {
    return Array.from(
      { length: 60 - dayjs(disabledDateTime).minute() },
      (v, i) => i + 1 + dayjs(disabledDateTime).minute()
    )
  } else {
    return []
  }
}

const coverUrl = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveWriteTake(formState, emits)
    }
  })
}

const initFormState = () => {
  formState.guestId = props.guestId
  formState.demandId = props.demandId
  if (props.houseId) formState.houseId = props.houseId
}

const handleCheckedHouse = (checkedData) => {
  formState.houseId = checkedData.id
  writeTakeState.basicData.title = checkedData.nameVillage
  writeTakeState.basicData.score = null
  writeTakeState.basicData.roomType = checkedData.toku
  writeTakeState.basicData.area = checkedData.buildArea
  writeTakeState.basicData.address = checkedData.area
  writeTakeState.basicData.total = null
  writeTakeState.basicData.average = checkedData.priceAverage
}

const handleUpload = (imgList: string[]) => {
  formState.lookUrl = imgList
}

const init = async () => {
  formState.guestId = props.guestId
  formState.demandId = props.demandId
  formState.id = props.bookedId
  if (props.houseId) {
    formState.houseId = props.houseId
    await getRentHouseDetail(props.houseId)
  }
}

init()

// 清空houseId表单字段校验
watch(
  () => formState.houseId,
  (nVal, oVal) => {
    // 手动清除表单校验错误信息
    if (nVal?.length > 0) {
      ruleFormRef.value.clearValidate('houseId')
    }
  }
)
</script>

<template>
  <div v-loading="loading" class="rent-write-booked-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="660px"
      title="录带看"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeWriteRentTakeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item label="带看客源">
          <div class="info-box">
            <span>{{ guestName }}</span>
            <span class="jy-padding-l10">{{ guestTel }}</span>
          </div>
        </el-form-item>
        <el-form-item
          label="带看房源"
          prop="houseId"
          :rules="[
            {
              required: true,
              message: '请选择带看房源',
              trigger: 'blur',
            },
          ]"
        >
          <el-row class="content-list">
            <el-col v-if="formState.houseId" :span="24" class="list-card">
              <el-image
                style="width: 140px; height: 105px"
                :src="writeTakeState.basicData?.coverUrl || coverUrl"
                fit="cover"
              />
              <div class="card-info">
                <div class="title-wrap">
                  <span class="title">{{ writeTakeState.basicData?.title }}</span>
                </div>
                <div class="des">
                  <span class="des-info">{{ writeTakeState.basicData?.roomType || '-' }}</span>
                  <span class="des-info">{{ writeTakeState.basicData?.area || '' }}㎡</span>
                </div>
                <div class="des">{{ writeTakeState.basicData?.address || '' }}</div>
                <div class="num-wrap">
                  <span class="interval">{{ writeTakeState.basicData?.average || '' }} 元/月</span>
                </div>
              </div>
            </el-col>
            <el-col v-if="!props.houseId" :span="4">
              <el-button type="primary" link @click="openDialog('checkRentHouseDialog')">{{
                formState.houseId ? '重新选择房源' : '选择房源'
              }}</el-button>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item
          label="带看时间"
          prop="lookTime"
          :rules="[
            {
              required: true,
              message: '请选择带看时间',
              trigger: 'blur',
            },
          ]"
        >
          <el-date-picker
            v-model="formState.lookTime"
            type="datetime"
            placeholder="请选择带看时间"
            format="YYYY/MM/DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :disabled-date="disabledDate"
            :disabled-hours="disabledHour"
            :disabled-minutes="disabledMinute"
            style="width: 340px"
          />
        </el-form-item>
        <el-form-item
          label="带看反馈"
          prop="lookRemark"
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
            v-model="formState.lookRemark"
            type="textarea"
            :autosize="{ minRows: 3, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请填写本次带看情况"
            style="width: 340px"
          />
        </el-form-item>
        <el-form-item
          label="带看凭证"
          prop="lookUrl"
          :rules="[
            {
              required: false,
              message: '请上传带看凭证',
              trigger: 'blur',
            },
          ]"
        >
          <ImageUpload
            file-type="guest_take"
            :action="action"
            :token="token"
            :img-list="formState.lookUrl"
            :width="140"
            :height="120"
            :max="1"
            @upload="handleUpload"
          />
        </el-form-item>
        <div class="msg">
          <div>通过手机录入带看（开启定位功能），会增加经纪人积分；</div>
          <div>如果房主和客户进行确认则有额外的积分奖励。</div>
        </div>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeWriteRentTakeDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 选择房源 -->
    <CheckRentHouseDialog
      v-if="dialog['checkRentHouseDialog']"
      @checked="handleCheckedHouse"
      @close="closeDialog('checkRentHouseDialog')"
    />
  </div>
</template>

<style lang="scss" scoped>
.rent-write-booked-dialog {
  .content-list {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: flex-start;
    .list-card {
      display: flex;
      gap: 14px;
      min-width: 380px;
      padding-bottom: 15px;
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
            color: #fc3d4b;
            font-weight: bold;
          }
          .unit {
            padding-left: 2px;
          }
        }
        .operator-wrap {
          display: flex;
        }
      }
    }
  }
  .msg {
    color: #f44336;
    padding-left: 100px;
  }
  :deep(.el-dialog__body) {
    padding-top: 10px;
    padding-bottom: 0;
  }
}
</style>

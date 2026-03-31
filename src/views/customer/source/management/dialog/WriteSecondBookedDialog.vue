<!--
 * @Description: 买二手-录约看 dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-25 09:47:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:35:12
-->
<script setup lang="ts">
import dayjs from 'dayjs'
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import useDialog from '@/hook/useDialog'
import useWriteSecondBookedDialog from '@/views/customer/source/management/hook/secondDetail/useWriteSecondBookedDialog'
import CheckSecondHouseDialog from '@/views/customer/source/management/dialog/CheckSecondHouseDialog.vue'
import { isLoading as loading } from '@/utils/http'

const { dialog, openDialog, closeDialog } = useDialog()
const { getSecondHouseDetail, writeBookedState, closeWriteBookedDialog, requestSaveWriteBooked } =
  useWriteSecondBookedDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
  // 房源id, 存在房源id时，需要带入房源信息
  houseId: {
    type: String,
    default: null,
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
const coverUrl = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.SecondWriteBookedForm>({
  // 客源id
  guestId: null,
  // 需求id
  demandId: null,
  // 房源id
  houseId: null,
  // 约看时间
  reservationTime: null,
  // 版本号
  version: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveWriteBooked(formState, emits)
    }
  })
}

const handleCheckedHouse = (checkedData) => {
  formState.houseId = checkedData.id
  writeBookedState.basicData.title = checkedData.nameVillage
  writeBookedState.basicData.score = checkedData.housingScore
  writeBookedState.basicData.roomType = checkedData.toku
  writeBookedState.basicData.area = checkedData.buildArea
  writeBookedState.basicData.address = checkedData.area
  writeBookedState.basicData.total = checkedData.priceSell
  writeBookedState.basicData.average = checkedData.priceAverage
}

const init = async () => {
  formState.guestId = props.guestId
  formState.demandId = props.demandId
  if (props.houseId) {
    formState.houseId = props.houseId
    await getSecondHouseDetail(props.houseId)
  }
}

init()

// 可选的最后日期，之后的日期、时间、分钟禁选(往后一分钟为了能点击当前时间)
const disabledDateTime = dayjs().subtract(1, 'day').format('YYYY-MM-DD HH:mm:ss')
// 禁选日期
const disabledDate = (time: Date) => {
  return time.getTime() < new Date(disabledDateTime).getTime()
}
// 约看时间(默认当前时间+1小时)
const defaultTime = dayjs().subtract(1, 'day').add(1, 'hour').format('YYYY-MM-DD HH:mm:ss')
</script>

<template>
  <div v-loading="loading" class="write-booked-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="660px"
      title="录约看"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeWriteBookedDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item label="约看客源">
          <div class="info-box">
            <span>{{ guestName }}</span>
            <span class="jy-padding-l10">{{ guestTel }}</span>
          </div>
        </el-form-item>
        <el-form-item
          label="约看房源"
          prop="houseId"
          :rules="[
            {
              required: true,
              message: '请选择约看房源',
              trigger: 'blur',
            },
          ]"
        >
          <el-row class="content-list">
            <el-col v-if="formState.houseId" :span="20" class="list-card">
              <el-image
                style="width: 140px; height: 105px"
                :src="writeBookedState.basicData?.coverUrl || coverUrl"
                fit="cover"
              />
              <div class="card-info">
                <div class="title-wrap">
                  <span class="title">{{ writeBookedState.basicData?.title }}</span>
                  <span class="sub-title">({{ writeBookedState.basicData?.score || '-' }})</span>
                </div>
                <div class="des">
                  <span class="des-info">{{ writeBookedState.basicData?.roomType || '-' }}</span>
                  <span class="des-info">{{ writeBookedState.basicData?.area || '' }}㎡</span>
                </div>
                <div class="des">{{ writeBookedState.basicData?.address || '' }}</div>
                <div class="num-wrap">
                  <span class="total">{{ writeBookedState.basicData?.total || '-' }}万</span>
                  <span class="interval">{{ writeBookedState.basicData?.average || '' }}元/㎡</span>
                </div>
              </div>
            </el-col>
            <!-- 匹配房源中的约看、带看，不允许修改房源信息 -->
            <el-col v-if="!props.houseId" :span="4">
              <el-button type="primary" link @click="openDialog('checkSecondHouseDialog')">{{
                formState.houseId ? '重新选择房源' : '选择房源'
              }}</el-button>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item
          label="约看时间"
          prop="reservationTime"
          :rules="[
            {
              required: true,
              message: '请选择约看时间',
              trigger: 'blur',
            },
          ]"
        >
          <el-date-picker
            v-model="formState.reservationTime"
            :disabled-date="disabledDate"
            type="datetime"
            placeholder="请选择约看时间"
            format="YYYY/MM/DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 340px"
            :default-time="defaultTime"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeWriteBookedDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 选择房源 -->
    <CheckSecondHouseDialog
      v-if="dialog['checkSecondHouseDialog']"
      @checked="handleCheckedHouse"
      @close="closeDialog('checkSecondHouseDialog')"
    />
  </div>
</template>

<style lang="scss" scoped>
.write-booked-dialog {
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
            padding-left: 10px;
          }
        }
        .operator-wrap {
          display: flex;
        }
      }
    }
  }
  :deep(.el-dialog__body) {
    padding-top: 10px;
    padding-bottom: 0;
  }
}
</style>

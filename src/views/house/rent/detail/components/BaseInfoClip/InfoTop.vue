<!--
 * @Description: 租赁详情-头部
 * @Date: 2023-02-21 16:23:27
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 16:50:22
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\BaseInfoClip\InfoTop.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import ShowAddress from '@/views/house/rent/detail/dialog/baseInfo/ShowAddress.vue'
import LowPrice from '@/views/house/rent/detail/dialog/baseInfo/LowPrice.vue'
import HomeownerPhone from '@/views/house/rent/detail/dialog/baseInfo/HomeownerPhone.vue'
import ChangePhone from '@/views/house/rent/detail/dialog/baseInfo/ChangePhone.vue'
import ErrorDialog from '@/views/house/rent/detail/dialog/OperateBarDialog/ErrorDialog.vue'
import {
  queryRelationOwner,
  queryTung,
  operationButtonPermission,
} from '@/api/house/rent/detail'
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()

const props = defineProps({
  detailData: {
    // 房源详情
    type: Object,
    default: () => {
      return {}
    },
  },
  btnList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
// 弹窗
const state = reactive({
  showAddress: false,
  echart: false,
  contactOwner: false,
  changPhone: false,
  houseCode: false,
  integrity: false,
  tung: '',
  lat: '',
  lng: '',
  changePhoneInfo: {}, //修改电话
  errorDialog: false,
  errorMessage: '',
  ownerPhoneInfo: {}, //联系房主
  downList: [], //按钮权限
})
// 查看坐标
const lookAddress = () => {
  state.showAddress = true
  state.lng = props.detailData.coordX
  state.lat = props.detailData.coordY
}
// 查看底价
const lookPrice = () => {
  state.echart = true
}
// 联系房主
const ownerPhone = async () => {
  const res = await queryRelationOwner(props.detailData.id)
  if (res.data.flagSucceed) {
    state.ownerPhoneInfo = res.data
    state.contactOwner = true
  } else {
    state.errorDialog = true
    state.errorMessage = res.data.failCount
  }
}
// 查看座栋
const lookTung = () => {
  queryTung(props.detailData.id).then((res) => {
    if (res.data.flagSucceed) {
      state.tung = res.data.tungName
    } else {
      ElMessage.warning(res.data.failCount)
    }
  })
}

/* 获取按钮操作权限 */
const getBtnPermissions = async (id) => {
  const res: any = await operationButtonPermission(id)
  state.downList = res.data.pcDownList || []
}

/* 根据按钮权限显示按钮 */
const showBtn = (type) => {
  console.log('🚀 ~ file: InfoTop.vue:113 ~ showBtn ~ type:', type)
  const obj = state.downList.find((i) => i.name === type)
  if (obj) {
    return true
  } else {
    return false
  }
}

initEnum()
setTimeout(() => {
  getBtnPermissions(props.detailData.id)
}, 1000)
</script>
<template>
  <div class="find">
    <div class="flex-left">
      <!-- 封面图 -->
      <img class="square" :src="detailData.coverUrl" />
      <!-- 标题 -->
      <div class="info-wrap">
        <div class="main-title">
          <!-- 用途、房源编号 -->
          <span class="hz-mr8"
            >{{ detailData.purposeName }} | {{ detailData.codeDeal }}</span
          >
          <span class="status-title hz-mr8">{{
            enumMap['HouseStateEnum']?.find(
              (i) => i.code === detailData.houseState,
            )?.label
          }}</span>
        </div>
        <div>
          <!-- 户型 -->
          <span class="sub-title hz-mr8">
            {{ detailData.num }}
          </span>
          <!-- 面积 -->
          <span class="sub-title hz-mr8">{{ detailData.buildArea }}㎡</span>
          <span class="sub-title hz-mr8">{{ detailData.floor }}</span>
        </div>
        <!-- 标签 -->
        <div class="tag-box">
          <template
            v-if="
              detailData.housingCategory && detailData.housingCategory.length
            "
          >
            <span
              v-for="item in detailData.housingCategory"
              :key="item.code"
              class="tag-loop"
              >{{ item }}</span
            >
          </template>
        </div>
        <!-- 地址 -->
        <div class="address">
          <span class="sub-title mr10"
            >{{ detailData.regionName }}-{{ detailData.areaName }}-{{
              detailData.nameVillage
            }}</span
          >
          <i class="address-icon" @click="lookAddress" />
          <span v-if="state.tung">{{ state.tung }}</span>
          <el-button
            v-if="showBtn('查看座栋')"
            class="tung-btn"
            type="text"
            @click="lookTung"
          >
            查看座栋
          </el-button>
        </div>
      </div>
    </div>
    <div class="flex-right">
      <!-- 价格 -->
      <div class="price">
        <div class="price-sale">
          <span class="num">{{ detailData.monthRent }}</span>
          <span class="unit">元 / 月</span>
          <i class="look" @click="lookPrice" v-if="showBtn('查看底价')" />
        </div>
        <div class="price-content">
          <!-- TODO:支付类型 -->
          <span class="sub-title">{{ detailData.payPeriodName }}</span>
        </div>
        <!-- TODO:可入住时间 -->
        <div class="sub-title">{{ detailData.canIn }}</div>
        <div class="rent-owner">
          <span class="sub-title">{{ detailData.contactName }} </span>
          <span class="sub-title mr10 vertical-line">|</span>
          <span class="mr11" v-if="showBtn('联系房主')" @click="ownerPhone"
            >联系房主
          </span>
        </div>
      </div>
    </div>
    <!-- 查看小区坐标 -->
    <ShowAddress
      v-if="state.showAddress"
      :lng="state.lng"
      :lat="state.lat"
      @on-cancel="state.showAddress = false"
    />
    <!-- 查看底价 -->
    <LowPrice
      v-if="state.echart"
      :id="detailData.id"
      @on-cancel="state.echart = false"
    />
    <!-- 联系房主 -->
    <HomeownerPhone
      v-if="state.contactOwner"
      :id="detailData.id"
      :info="state.ownerPhoneInfo"
      @on-cancel="state.contactOwner = false"
    />
    <!-- 修改电话 -->
    <ChangePhone
      v-if="state.changPhone"
      :id="detailData.id"
      :info="state.changePhoneInfo"
      @on-cancel="state.changPhone = false"
    />
    <!-- 公共组件：失败提醒 -->
    <ErrorDialog
      v-if="state.errorDialog"
      :message="state.errorMessage"
      @on-cancel="state.errorDialog = false"
    />
  </div>
</template>
<style lang="scss" scoped>
@import '@/views/house/second/detail/components/BaseInfoClip/baseInfo.scss';

.rent-owner {
  margin-top: 10px;
}

.status-title {
  display: inline-block;
  min-width: 50px;
}
</style>

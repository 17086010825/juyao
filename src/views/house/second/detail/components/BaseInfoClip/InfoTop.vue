<!--
 * @Description: 房源详情-头部
 * @Date: 2023-01-10 15:37:35
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-23 14:46:57
 * @FilePath: \juyao-business\src\views\house\second\detail\components\BaseInfoClip\InfoTop.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import ShowAddress from '@/views/house/second/detail/dialog/baseInfo/ShowAddress.vue'
import EchartsDialog from '@/views/house/second/detail/dialog/baseInfo/EchartsDialog.vue'
import HomeownerPhone from '@/views/house/second/detail/dialog/baseInfo/HomeownerPhone.vue'
import ChangePhone from '@/views/house/second/detail/dialog/baseInfo/ChangePhone.vue'
import HouseCode from '@/views/house/second/detail/dialog/baseInfo/HouseCode.vue'
import Integrity from '@/views/house/second/detail/dialog/baseInfo/Integrity.vue'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'
import { operationButtonPermission } from '@/api/house/second/detail'
import {
  queryRealNumber,
  queryRelationOwner,
  queryTung,
} from '@/api/house/second/detail'
import useEnum from '@/hook/useEnum'
import { useSecondDetailStore } from '@/views/house/second/detail/store/useSecondDetailStore'
const { queryDetails } = useSecondDetailStore()
const { initEnum, enumMap } = useEnum()

const props = defineProps({
  detailData: {
    // 房源详情
    type: Object,
    default: () => {
      return {}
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
  downList: [], //基本详情按钮列表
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
// 修改电话号
const changePhoneClick = async () => {
  const res = await queryRealNumber(props.detailData.id)
  if (res.data.flagSucceed) {
    state.changePhoneInfo = {
      id: props.detailData.id,
      contacts: res.data.contactList || [],
    }
    state.changePhoneInfo.contacts?.forEach((i) => {
      enumMap.value['guest_relation'].forEach((j) => {
        if (j.label === i.ownerRelation) {
          // 将ownerRelation字段转为code数值
          i.ownerRelation = j.code
        }
      })
    })

    state.changPhone = true
  } else {
    state.errorDialog = true
    state.errorMessage = res.data.failCount
  }
}

/* 获取按钮操作权限 */
const getBtnPermissions = async (id) => {
  const res: any = await operationButtonPermission(id)
  state.downList = res.data.pcDownList || []
}
/* 根据按钮权限显示按钮 */
const showBtn = (type) => {
  const obj = state.downList.find((i) => i.name === type)
  if (obj) {
    return true
  } else {
    return false
  }
}
setTimeout(() => {
  getBtnPermissions(props.detailData.id)
}, 1000)
console.log('InfoTop', props.detailData.id)
initEnum()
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
          <div v-if="detailData.goodHouse" class="tag-left">优质好房</div>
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
        <!-- 房源分 -->
        <div
          v-if="
            detailData.purpose !== 4 &&
            detailData.purpose !== 5 &&
            detailData.purpose !== 8
          "
        >
          <!-- 商铺和写字楼、车位没有房源分和维护度 -->
          <!-- 1:住宅，2:别墅，3:公寓，4:商铺，5:写字楼，8:车位 -->
          <span class="sub-title mr10"
            >房源分：{{ detailData.houseScore }}</span
          >
          <span class="mr11" @click="state.houseCode = true">解读</span>
        </div>
      </div>
    </div>
    <div class="flex-right">
      <!-- 价格 -->
      <div class="price">
        <div class="price-sale">
          <span class="num">{{ detailData.priceSell }}</span>
          <span class="unit">万</span>
          <i class="look" v-if="showBtn('查看底价')" @click="lookPrice" />
        </div>
        <div class="price-content">
          <span class="sub-title">{{ detailData.priceAverage }}</span
          >元/平米
        </div>
        <div class="owner">
          <span class="sub-title">{{ detailData.contactName }} </span>
          <div v-if="showBtn('联系房主')">
            <span class="sub-title mr10 vertical-line">|</span>
            <span class="mr11" @click="ownerPhone">联系房主 </span>
          </div>
          <div v-if="showBtn('修改电话')">
            <span class="sub-title mr10 vertical-line"> | </span>
            <span class="mr11" @click="changePhoneClick">修改电话</span>
          </div>
        </div>

        <!-- 房源维护完整度 -->
        <div style="margin-top: 5px">
          <!-- TODO:商铺和写字楼、车位没有房源分和维护度 -->
          <span class="sub-title mr10"
            >房源维护完整度：{{ detailData.maintainScore }}</span
          >
          <span class="mr11" @click="state.integrity = true">详情</span>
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
    <EchartsDialog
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
    <!-- 房源分 -->
    <HouseCode
      v-if="state.houseCode"
      :id="detailData.id"
      @on-cancel="state.houseCode = false"
      @refresh="queryDetails"
    />
    <!-- 房源维护完整度 -->
    <Integrity
      v-if="state.integrity"
      :id="detailData.id"
      @on-cancel="state.integrity = false"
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
@import './baseInfo.scss';

.status-title {
  display: inline-block;
  min-width: 50px;
}
</style>

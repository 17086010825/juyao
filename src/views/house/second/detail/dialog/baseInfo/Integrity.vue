<!--
 * @Description: 房源维护完整度
 * @Date: 2023-01-12 15:33:24
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-23 13:36:54
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\baseInfo\Integrity.vue
-->
<script lang="ts" setup>
import { queryMaintainScore } from '@/api/house/second/detail'
const props = defineProps({
  id: String,
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  info: {
    vr: '',
    vrSubtotal: '',
    picture: '',
    floorPlan: '',
    emphasisSubtotal: '',
    housingTaxation: '',
    situation: '',
    elevator: '',
    housingSource: '',
    sellPoints: '',
    elevatorFamily: '',
    buildYear: '',
    houseType: '',
    ownershipYears: '',
    watchMode: '',
    houseSituation: '',
    payModeSecond: '',
    pledgeStatus: '',
    followSubtotal: '',
    follow1: '',
    follow2: '',
    keyScore: '',
    houseEvaluate: '',
  },
})
// 获取房源维护度
const getInfo = async () => {
  const res = await queryMaintainScore(props.id)
  state.info = res.data
  console.log('🚀 ~ file: Integrity.vue:21 ~ getInfo ~ res', res)
}
const onCancel = () => {
  emit('onCancel')
}
// 获取0样式
const getClassZero = (str) => {
  if (str.slice(0, 1) === '0') {
    return 'zero'
  } else {
    return ''
  }
}

getInfo()
</script>
<template>
  <el-dialog v-model="state.visible" width="600px" :before-close="onCancel">
    <span class="dialog-title">房源维护度</span>

    <div class="title">
      <span>VR及图片</span>
      <span :class="getClassZero(state.info.vrSubtotal)">{{ state.info.vrSubtotal }}</span>
    </div>
    <div class="title bg">
      <span>有VR</span>
      <span :class="getClassZero(state.info.vr)">{{ state.info.vr }}</span>
    </div>
    <div class="title bg">
      <span>房屋图片</span>
      <span :class="getClassZero(state.info.picture)">{{ state.info.picture }}</span>
    </div>
    <div class="title bg">
      <span>户型图片</span>
      <span :class="getClassZero(state.info.floorPlan)">{{ state.info.floorPlan }}</span>
    </div>

    <div class="title">
      <span>重点字段</span>
      <span :class="getClassZero(state.info.emphasisSubtotal)">{{ state.info.emphasisSubtotal }}</span>
    </div>
    <div class="title bg">
      <span>房源税费</span>
      <span :class="getClassZero(state.info.housingTaxation)">{{ state.info.housingTaxation }}</span>
    </div>
    <div class="title bg">
      <span>把山情况</span>
      <span :class="getClassZero(state.info.situation)">{{ state.info.situation }}</span>
    </div>
    <div class="title bg">
      <span>有无电梯</span>
      <span :class="getClassZero(state.info.elevator)">{{ state.info.elevator }}</span>
    </div>
    <div class="title bg">
      <span>房屋来源</span>
      <span :class="getClassZero(state.info.housingSource)">{{ state.info.housingSource }}</span>
    </div>
    <div class="title bg">
      <span>核心卖点</span>
      <span :class="getClassZero(state.info.sellPoints)">{{ state.info.sellPoints }}</span>
    </div>
    <div class="title bg">
      <span>房屋梯户</span>
      <span :class="getClassZero(state.info.elevatorFamily)">{{ state.info.elevatorFamily }}</span>
    </div>
    <div class="title bg">
      <span>建筑年代</span>
      <span :class="getClassZero(state.info.buildYear)">{{ state.info.buildYear }}</span>
    </div>
    <div class="title bg">
      <span>房屋类型</span>
      <span :class="getClassZero(state.info.houseType)">{{ state.info.houseType }}</span>
    </div>
    <div class="title bg">
      <span>产权年限</span>
      <span :class="getClassZero(state.info.ownershipYears)">{{ state.info.ownershipYears }}</span>
    </div>
    <div class="title bg">
      <span>看房方式</span>
      <span :class="getClassZero(state.info.watchMode)">{{ state.info.watchMode }}</span>
    </div>
    <div class="title bg">
      <span>房屋现状</span>
      <span :class="getClassZero(state.info.houseSituation)">{{ state.info.houseSituation }}</span>
    </div>
    <div class="title bg">
      <span>付款方式</span>
      <span :class="getClassZero(state.info.payModeSecond)">{{ state.info.payModeSecond }}</span>
    </div>
    <div class="title bg">
      <span>有无抵押</span>
      <span :class="getClassZero(state.info.pledgeStatus)">{{ state.info.pledgeStatus }}</span>
    </div>

    <div class="title">
      <span>跟进</span>
      <span :class="getClassZero(state.info.followSubtotal)">{{ state.info.followSubtotal }}</span>
    </div>
    <div class="title bg">
      <span>15日内有跟进</span>
      <span :class="getClassZero(state.info.follow1)">{{ state.info.follow1 }}</span>
    </div>
    <div class="title bg">
      <span>30日内有跟进</span>
      <span :class="getClassZero(state.info.follow2)">{{ state.info.follow2 }}</span>
    </div>

    <div class="title">
      <span>有钥匙</span>
      <span :class="getClassZero(state.info.keyScore)">{{ state.info.keyScore }}</span>
    </div>

    <div class="title">
      <span>有房评</span>
      <span :class="getClassZero(state.info.houseEvaluate)">{{ state.info.houseEvaluate }}</span>
    </div>
  </el-dialog>
</template>
<style lang="scss" scoped>
.title {
  display: flex;
  justify-content: space-between;
  background: #e8f4ff;
  padding: 5px 18px;
  margin-bottom: 12px;
  margin-top: 10px;
}
.bg {
  background: #fff;
  padding-bottom: 0px;
  margin-bottom: 0;
}
.no-zero {
  color: #b6babf;
}
.zero {
  color: #f52938;
}
.dialog-title {
  color: #1f2329;
  font-weight: 600;
  font-size: 16px;
  position: absolute;
  top: 20px;
  &::before {
    content: '';
    height: 12px;
    width: 3px;
    background: #3370ff;
    display: inline-block;
    margin-right: 13px;
  }
}
</style>

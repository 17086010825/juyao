<!--
 * @Description: 房源分
 * @Date: 2023-01-12 13:13:57
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-06 15:39:33
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\baseInfo\HouseCode.vue
-->
<script lang="ts" setup>
import { queryHousingScore } from '@/api/house/second/detail'
import EhartsRadar from '@/components/Echarts/EhartsRadar.vue'
const props = defineProps({
  id: String,
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  indicator: [
    { name: '价格竞争力', max: 10 },
    { name: '房源优势', max: 10 },
    { name: '业主配合度', max: 10 },
    { name: '住房宝热搜', max: 10 },
    { name: '房源热度', max: 10 },
  ],
  echarList: [],
  info: {
    houseTotal: '',
    lastUpdate: '',
    priceSubtotal: '',
    dealScore: '',
    sellingScore: '',
    houseSubtotal: '',
    followNum: '',
    lookNum: '',
    promotionNum: '',
    hezSubtotal: '',
    browseNum: '',
    collectNum: '',
    opportunityNum: '',
    flagCollection: '',
    flagKey: '',
    flagWatch: '',
    cooperateSubtotal: '',
    advantageSubtotal: '',
    flagMetro: '',
    flagEdge: '',
    flagTop: '',
    flagTaxation: '',
    flagLuxury: '',
    houseAge: '',
    depreciateAmout: '',
  },
})
// 获取房源分
const getInfo = async () => {
  const res = await queryHousingScore(props.id)
  state.info = res.data
  state.echarList = [
    res.data.priceSubtotal, //价格竞争
    res.data.advantageSubtotal, //房源优势
    res.data.cooperateSubtotal, //业务配合度
    res.data.hezSubtotal, //住房宝热度
    res.data.houseSubtotal, //房源热度
  ]
}

const onCancel = () => {
  emit('onCancel')
}

getInfo()
</script>
<template>
  <el-dialog v-model="state.visible" width="600px" :before-close="onCancel">
    <span class="dialog-title">房源分</span>
    <EhartsRadar
      :indicator="state.indicator"
      echart-name="houseCode"
      :value-list="state.echarList"
    />
    <div class="code-box">
      <div class="code">房源分：{{ state.info.houseTotal }}分</div>
    </div>
    <div class="analyze-data">
      <div class="general-title">以下为大数据打分核心指标：</div>
      <div class="time-box">
        数据更新时间：
        <span class="code-text">{{ state.info.lastUpdate }}</span>
      </div>

      <div class="title">【价格竞争力：{{ state.info.priceSubtotal }}分】</div>
      <div class="code-box-item">
        <div>
          成交价竞争分：
          <span class="code-text">{{ state.info.dealScore }}</span>
        </div>
        <div>
          挂排价竞争分：
          <span class="code-text">{{ state.info.sellingScore }}</span>
        </div>
      </div>

      <div class="title">【房源热度：{{ state.info.houseSubtotal }}分】</div>
      <div class="code-box-item">
        <div>
          30天内跟进：
          <span class="code-text">{{ state.info.followNum }}</span>
        </div>
        <div>
          30天内带看：
          <span class="code-text">{{ state.info.lookNum }}</span>
        </div>
        <div>
          30天内推广：
          <span class="code-text">{{ state.info.promotionNum }}</span>
        </div>
      </div>

      <div class="title">【住房宝热度：{{ state.info.hezSubtotal }}分】</div>
      <div class="code-box-item">
        <div>
          月浏览量：
          <span class="code-text">{{ state.info.browseNum }}</span>
        </div>
        <div>
          月收藏量：
          <span class="code-text">{{ state.info.collectNum }}</span>
        </div>
        <div>
          月商机量：
          <span class="code-text">{{ state.info.opportunityNum }}</span>
        </div>
      </div>

      <div class="title">
        【业主配合度：{{ state.info.cooperateSubtotal }}分】
      </div>
      <div class="code-box-item">
        <div>
          是否随时看房：
          <span class="code-text">{{ state.info.flagWatch }}</span>
        </div>
        <div>
          是否有钥匙：
          <span class="code-text">{{ state.info.flagKey }}</span>
        </div>
        <div>
          VIP封盘：
          <span class="code-text">{{ state.info.flagCollection }}</span>
        </div>
        <div>
          30天内议价金额：
          <span class="code-text">{{ state.info.depreciateAmout }}</span>
        </div>
      </div>

      <div class="title">
        【房源优势：{{ state.info.advantageSubtotal }}分】
      </div>
      <div class="code-box-item">
        <div>
          近地铁：
          <span class="code-text">{{ state.info.flagMetro }}</span>
        </div>
        <div>
          把山临街：
          <span class="code-text">{{ state.info.flagEdge }}</span>
        </div>
        <div>
          楼层：
          <span class="code-text">{{ state.info.flagTop }}</span>
        </div>
        <div>
          产权过五：
          <span class="code-text">{{ state.info.flagTaxation }}</span>
        </div>
        <div>
          装修：
          <span class="code-text">{{ state.info.flagLuxury }}</span>
        </div>
        <div>
          房龄：
          <span class="code-text">{{ state.info.houseAge }}</span>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<style lang="scss" scoped>
.code-box {
  display: flex;
  justify-content: center;

  .code {
    background: #e4e7ec;
    color: #3370ff;
    width: 180px;
    text-align: center;
    font-size: 16px;
    font-weight: 500;
    padding: 7px;
    border-radius: 32px;
  }
}

.analyze-data {
  margin-top: 32px;

  .general-title {
    color: #252525;
    font-weight: 400;
  }

  .time-box {
    margin-bottom: 18px;
    color: #b6babf;
    font-weight: 400;
    margin-top: 5px;
  }
}

.code-text {
  margin-left: 5px;
  color: #b6babf;
}

.title {
  color: #252525;
  font-weight: 500;
  margin-bottom: 14px;
}

.code-box-item {
  color: #b6babf;
  display: grid;
  grid-template-columns: 200px 200px 200px;
  margin-bottom: 16px;
  line-height: 24px;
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

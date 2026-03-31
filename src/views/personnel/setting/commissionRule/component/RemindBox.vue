<!--
 * @Description: 提成规则-提点
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 09:23:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 19:25:22
-->
<script setup lang="ts">
import useRemindBox from '@/views/personnel/setting/commissionRule/hooks/useRemindBox'
import Achievement from '@/views/personnel/setting/commissionRule/component/Achievement.vue'
import RightComponent from '@/views/personnel/setting/commissionRule/component/RightComponent.vue'
import RightComList from '@/views/personnel/setting/commissionRule/component/RightComList.vue'
import useEnum from '@/hook/useEnum'
const props = defineProps({
  agentRatio: Number, //中介类基础提点（外层）
  financeRatio: Number, //金融类基础提点（外层）
  editInfo: {
    // 反显数据
    type: Object,
    default: {},
  },
  dialogType: String,
})
const emit = defineEmits(['getTabList'])
const { tabList, state, handelTab, totalInter, totalFinance, openHandel } =
  useRemindBox()
const { initEnum, enumMap } = useEnum()

const working = ref() //工龄

// 监听获取总值
watchEffect(() => {
  let totalInter = 0
  let totalFinance = 0
  tabList.forEach((i) => {
    totalInter += Number(i.totalInter)
    totalFinance += Number(i.totalFinance)
  })

  state.totalInter = totalInter + Number(props.agentRatio)
  state.totalFinance = totalFinance + Number(props.financeRatio)
})

// 获取类型下数据
const transferList = (data, id) => {
  if (id === 5) {
    tabList[4].rankType = data.info.divide //级别划分方式
    tabList[4].periodType = data.info.period //业绩累计周期
    tabList[4].dealTypes = data.info.type //累计交易类型
    tabList[4].percentageType = data.info.way //提点方式
    data.data?.forEach((i, index) => {
      i.ord = index + 1
      // 业绩类型传的字段
      i.decimalStart = Number(i.integerStart)
      i.decimalEnd = i.integerEnd ? Number(i.integerEnd) : null
    })

    tabList[4].conditionVOList = data.data
  } else {
    data.forEach((i, index) => {
      i.version = 0
      i.ord = index + 1
      i.dicValue = i.code //枚举值
    })
    tabList[id - 1].conditionVOList = data
  }

  emit('getTabList', tabList)
}

setTimeout(() => {
  if (props.dialogType === '修改') {
    props.editInfo.extraVOList?.forEach((j) => {
      tabList.forEach((i) => {
        if (i.extraType === j.extraType) {
          i.flagValid = j.flagValid
          i.inter += j.agentMaxRatio
          i.finance += j.financeMaxRatio
          i.conditionVOList = j.conditionVOList
        }
      })
    })
    //加入数值总数
    tabList.forEach((i) => {
      i.totalInter += i.inter
      i.totalFinance += i.finance
    })
  }
}, 1000)

initEnum()
</script>

<template>
  <div>
    <div class="remind-box">
      <div class="left">
        <div
          @click="handelTab(index)"
          :class="[
            'left-item',
            state.tabActived - 1 === index ? 'actived' : '',
          ]"
          v-for="(item, index) in tabList"
        >
          <span>{{ item.label }}</span>
          <span class="state" v-if="item.flagValid"
            >{{ item.inter ? '+' + item.inter + '%' : 0 }} &nbsp;
            {{ item.finance ? '+' + item.finance + '%' : 0 }}</span
          >
          <span v-else>未开启</span>
        </div>
      </div>
      <div class="right">
        <!-- 工龄 -->
        <div v-show="state.tabActived === 1">
          <RightComponent
            ref="working"
            :top-info="{
              flagValid: tabList[0].flagValid,
              title: '启用工龄计算提点规则',
              text: '以员工累计工龄计算，满足条件后增加相应的点',
            }"
            type-text="天"
            :type-id="1"
            :edit-info="dialogType === '修改' && editInfo.extraVOList[0]"
            :dialog-type="dialogType"
            @openHandel="openHandel"
            @totalInter="totalInter"
            @totalFinance="totalFinance"
            @transferList="transferList"
          />
        </div>
        <!-- 经纪人积分 -->
        <div v-if="state.tabActived === 2">
          <RightComponent
            :top-info="{
              flagValid: tabList[1].flagValid,
              title: '启用经纪人积分计算提点规则',
              text: '以经纪人积分计算，满足条件后增加相应的提点',
            }"
            type-text="分"
            :type-id="2"
            :dialog-type="dialogType"
            @openHandel="openHandel"
            @totalInter="totalInter"
            @totalFinance="totalFinance"
            @transferList="transferList"
            :edit-info="dialogType === '修改' && editInfo.extraVOList[1]"
          />
        </div>
        <!--  学历 -->
        <div v-show="state.tabActived === 3">
          <RightComList
            :top-info="{
              flagValid: tabList[2].flagValid,
              title: '启用学历计算提点规则',
              text: '以员工学历计算，满足条件后增加相应的提点',
            }"
            :type-id="3"
            :dialog-type="dialogType"
            @openHandel="openHandel"
            @interHandel="totalInter"
            @financeHandel="totalFinance"
            @transferList="transferList"
            :edit-info="dialogType === '修改' && editInfo.extraVOList[2]"
          />
        </div>
        <!-- 证书 -->
        <div v-show="state.tabActived === 4">
          <RightComList
            :top-info="{
              flagValid: tabList[3].flagValid,
              title: '启用证书计算提点规则',
              text: '以员工持有证书计算，满足多个条件累计增加相应的提点',
            }"
            :type-id="4"
            @openHandel="openHandel"
            @interHandel="totalInter"
            @financeHandel="totalFinance"
            @transferList="transferList"
            :edit-info="dialogType === '修改' && editInfo.extraVOList[3]"
            :dialog-type="dialogType"
          />
        </div>
        <!-- 业绩 -->
        <Achievement
          v-show="state.tabActived === 5"
          @openHandel="openHandel"
          @totalInter="totalInter"
          @totalFinance="totalFinance"
          @sub-data="transferList"
          :edit-info="dialogType === '修改' && editInfo.extraVOList[4]"
          :dialog-type="dialogType"
        />
      </div>
    </div>
    <div class="total-remind">
      <span class="total-title">目前最高提点</span>
      <span>中介类：</span>
      <span class="num">{{ state.totalInter }}</span
      >%
      <span>金融类：</span>
      <span class="num">{{ state.totalFinance }}</span
      >%
    </div>
  </div>
</template>

<style lang="scss" scoped>
.remind-box {
  width: 100%;
  display: flex;
  min-height: 300px;
  padding: 0 30px 0 30px;
  .left {
    width: 30%;
    height: 100%;

    .left-item {
      padding: 8px;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      .state {
        color: rgb(154, 154, 154);
      }
    }
    .actived {
      background: rgb(230, 247, 255);
      color: rgb(22, 132, 252);
      border-right: 3px solid rgb(22, 132, 252);
    }
  }
  .right {
    width: 70%;
    height: 100%;
    border-left: 1px solid #e1e1e1;
  }
}
.total-remind {
  text-align: right;
  .total-title {
    margin-right: 20px;
  }
  .num {
    color: rgba(203, 164, 63, 1);
    font-size: 16px;
    font-weight: bold;
  }
}
</style>

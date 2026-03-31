<!--
 * @Description: 提点组件（自增列表）
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 10:32:17
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 16:15:29
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import { ElMessage } from 'element-plus'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  topInfo: {
    // 上方信息，open，title，text三个参数
    type: Object,
    default: {},
  },
  typeText: String, //条件单位
  typeId: Number, //类型id
  editInfo: {
    type: Object, //反显数据
    default: {},
  },
  dialogType: String,
})
const emit = defineEmits([
  'openHandel',
  'totalInter',
  'totalFinance',
  'transferList',
])
const state = reactive({
  rankType: null,
  info: {},
})

const tableList = ref([
  {
    integerStart: 0,
    integerEnd: null,
    agentConditionRatio: 0,
    financeConditionRatio: 0,
  },
])
watchEffect(() => {
  state.info = props.topInfo
  if (props.dialogType === '修改') {
    tableList.value = props.editInfo.conditionVOList
      ? props.editInfo.conditionVOList
      : [
          {
            integerStart: 0,
            integerEnd: null,
            agentConditionRatio: 0,
            financeConditionRatio: 0,
          },
        ]

    state.rankType = props.editInfo.rankType || null
  }
})

// 删除
const deleteHandel = (index) => {
  tableList.value.splice(index, 1)
  getNumFun('totalInter', 'agentConditionRatio')
  getNumFun('totalFinance', 'financeConditionRatio')
}
// 增加级别
const addHandel = () => {
  tableList.value.push({
    integerStart: null,
    integerEnd: null,
    agentConditionRatio: 0,
    financeConditionRatio: 0,
  })
}
// 是否开启
const openHandel = (e) => {
  if (e === false) {
    tableList.value = [
      {
        integerStart: null,
        integerEnd: null,
        agentConditionRatio: 0,
        financeConditionRatio: 0,
      },
    ]
  }
  emit('openHandel', { flagValid: e, typeId: props.typeId })
}

// 传递最大值和总数公共函数
const getNumFun = (str, type) => {
  let maxNum = 0
  let total = 0
  tableList.value.forEach((i) => {
    if (maxNum < Number(i[type])) {
      // 获取列表最大值
      maxNum = Number(i[type])
    }
    // 获取数组中介类总和
    total += Number(i[type])
  })
  emit(str, { max: maxNum, total: total, id: props.typeId })
  // 传递填好数组
  emit('transferList', tableList.value, props.typeId, state.rankType)
}

initEnum()
</script>

<template>
  <div class="right-component">
    <div class="top">
      <el-switch
        v-model="state.info.flagValid"
        @change="openHandel"
        :active-value="1"
        :inactive-value="0"
      />
      <span class="title">{{ state.info.title }}</span>
      <span class="text">{{ state.info.text }}</span>
    </div>
    <div class="rank-top" v-if="typeText === '元'">
      <div class="rank-title">级别划分方式</div>
      <el-select v-model="state.rankType">
        <el-option
          v-for="item in enumMap['WageAchievementRankEnum']"
          :key="item.code"
          :label="item.label"
          :value="item.code"
        />
      </el-select>
    </div>
    <div class="bottom">
      <div class="table-title">
        <div class="rank">级别</div>
        <div class="condition">条件</div>
        <div class="intermediary">中介类增加提点</div>
        <div class="finance">金融类增加提点</div>
      </div>

      <!-- 未开启不可填写条件区间，未填写条件区间不可填写中介类，金融类数值 -->
      <div class="content" v-for="(item, index) in tableList">
        <div class="rank rank-content">{{ index + 1 }}</div>
        <div class="condition condition-content">
          <el-input
            style="width: 80px"
            :disabled="!state.info.flagValid || index === 0"
            @blur="emit('transferList', tableList, props.typeId)"
            v-number
            v-model="item.integerStart"
          />
          <span class="type-text">{{ index ? '<' : '<=' }}</span>
          <el-input
            style="width: 80px"
            :disabled="!state.info.flagValid"
            @blur="emit('transferList', tableList, props.typeId)"
            v-number
            v-model="item.integerEnd"
          />
          <span class="type-text">{{ typeText }}</span>
        </div>
        <div class="intermediary inter-content">
          <el-input
            style="width: 120px"
            v-model="item.agentConditionRatio"
            @blur="getNumFun('totalInter', 'agentConditionRatio')"
          >
            <template #append> % </template>
          </el-input>
        </div>
        <div class="finance finance-content">
          <el-input
            style="width: 120px"
            v-model="item.financeConditionRatio"
            @blur="getNumFun('totalFinance', 'financeConditionRatio')"
          >
            <template #append> % </template>
          </el-input>
        </div>
        <el-button
          link
          type="primary"
          v-if="index !== 0"
          @click="deleteHandel(index)"
          >删除</el-button
        >
      </div>
    </div>
    <el-button @click="addHandel">增加级别</el-button>
  </div>
</template>

<style lang="scss" scoped>
@import '@/views/personnel/setting/commissionRule/component/style.scss';
.rank-top {
  width: 100%;
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  .rank-title {
    margin-right: 20px;
  }
}
</style>

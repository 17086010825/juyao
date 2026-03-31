<!--
 * @Description: 提成规则右侧列表组件（循环列表）
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 13:20:59
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 21:16:50
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  topInfo: {
    // 上方信息，open，title，text三个参数
    type: Object,
    default: {},
  },
  typeId: Number, //类型id
  editInfo: {
    type: Object, //反显数据
    default: {},
  },
  dialogType: String,
})
const emit = defineEmits([
  'interHandel',
  'financeHandel',
  'openHandel',
  'transferList',
])
const state = reactive({
  info: {},
})
const tableList = ref([])

// 是否开启
const openHandel = (e) => {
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
  emit('transferList', tableList.value, props.typeId)
}
const getList = () => {
  const arr =
    props.typeId === 3
      ? enumMap.value['WagePercentageQualificationEnum']
      : enumMap.value['WagePercentageCertificateEnum']
  arr?.forEach((i) => {
    i.agentConditionRatio = 0
    i.financeConditionRatio = 0
  })
  tableList.value = arr
}
watchEffect(() => {
  console.log(789)
  state.info = props.topInfo
})
onMounted(() => {})
initEnum()
setTimeout(() => {
  getList()
  if (props.dialogType === '修改') {
    if (props.editInfo.conditionVOList) {
      tableList.value?.forEach((i) => {
        props.editInfo.conditionVOList.forEach((j) => {
          if (i.code === j.dicValue) {
            i.agentConditionRatio = j.agentConditionRatio
            i.financeConditionRatio = j.financeConditionRatio
          }
        })
      })
    }
  }
}, 1000)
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
    <div class="bottom">
      <div class="table-title">
        <div class="rank">级别</div>
        <div class="condition">条件</div>
        <div class="intermediary">中介类增加提点</div>
        <div class="finance">金融类增加提点</div>
      </div>

      <div class="content" v-for="(item, index) in tableList">
        <div class="rank rank-content">{{ index + 1 }}</div>
        <div class="condition condition-content">
          {{ item.label }}
        </div>
        <div class="intermediary inter-content">
          <el-input
            :disabled="!state.info.flagValid"
            style="width: 120px"
            v-model="item.agentConditionRatio"
            @blur="getNumFun('interHandel', 'agentConditionRatio')"
          >
            <template #append> % </template>
          </el-input>
        </div>
        <div class="finance finance-content">
          <el-input
            :disabled="!state.info.flagValid"
            style="width: 120px"
            v-model="item.financeConditionRatio"
            @blur="getNumFun('financeHandel', 'financeConditionRatio')"
          >
            <template #append> % </template>
          </el-input>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '@/views/personnel/setting/commissionRule/component/style.scss';
</style>

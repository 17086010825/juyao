<!--
 * @Description: 业绩组件
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 10:15:11
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 17:04:26
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import RightComponent from '@/views/personnel/setting/commissionRule/component/RightComponent.vue'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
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
  'subData',
])
const form = ref({
  period: '',
  type: [],
  way: '',
})
//传递给父组件数组
const subData = ref({
  data: [],
  info: {
    period: null,
    type: '',
    way: null,
    divide: null,
  },
})

const openHandel = (form) => {
  emit('openHandel', form)
}
const totalInter = (data) => {
  emit('totalInter', data)
}
const totalFinance = (data) => {
  emit('totalFinance', data)
}

//获取数组
const transferList = (data, id, rankType) => {
  subData.value.data = data
  subData.value.info.divide = rankType
  emit('subData', subData.value, 5)
}
// 监听选项传给父组件
watch(
  () => [form.value.period, form.value.type, form.value.way],
  (nVal) => {
    subData.value.info.period = nVal[0]
    subData.value.info.type = nVal[1].join(',')
    subData.value.info.way = nVal[2]
    if (props.dialogType === '修改') {
      subData.value.data = props.editInfo.conditionVOList
    }
    emit('subData', subData.value, 5)
  },
)

setTimeout(() => {
  if (props.dialogType === '修改') {
    form.value.period = props.editInfo.periodType
    subData.value.info.divide = props.editInfo.rankType
    props.editInfo.dealTypes?.split(',').forEach((i) => {
      form.value.type.push(Number(i))
    })
    form.value.way = props.editInfo.percentageType
  }
}, 1200)

initEnum()
</script>

<template>
  <div>
    <RightComponent
      :top-info="{
        flagValid: editInfo.flagValid || false,
        title: '启用业绩计算提点规则',
        text: '以业绩金额计算，满足条件后增加相应的提点',
      }"
      type-text="元"
      :type-id="5"
      :dialog-type="dialogType"
      @openHandel="openHandel"
      @totalInter="totalInter"
      @totalFinance="totalFinance"
      @transferList="transferList"
      :edit-info="dialogType === '修改' && editInfo"
    />
    <el-form class="form" :model="form" label-width="120">
      <el-form-item label="业绩累计周期">
        <el-select v-model="form.period">
          <el-option
            v-for="item in enumMap['WageAchievementTotalPeriodEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="累计交易类型">
        <el-checkbox-group v-model="form.type">
          <el-checkbox
            v-for="item in enumMap['DealTypeEnum']"
            :label="item.code"
            >{{ item.label }}</el-checkbox
          >
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="提点方式">
        <el-select v-model="form.way">
          <el-option
            v-for="item in enumMap['WageAchievementDeliveryEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.form {
  margin-top: 30px;
}
</style>

<!-- 新增提成规则-条件卡片-（业绩，经纪人积分，排名） -->
<script lang="ts" setup>
const props = defineProps({
  type: {
    type: Object,
    default: () => {
      return {}
    },
  }, //判断新增或者编辑,返回两个字段is，key。id：规则id，key是第一个input字段名称（每个部分字段不同）
  checkLabel: String, //选择框label
  buttonText: {
    type: String,
    default: '添加条件',
  },
  inputIfo: {
    // input信息
    type: Object,
    default: () => {
      return {}
    },
  },
  showEditList: {
    // 反显修改信息
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['agencySumUp', 'agentSumUp'])
const list = ref([{ firstValue: 0, agencyFee: 0, agentFee: 0 }])
const checkbox = ref(false)
const sumUp = reactive({
  agencyFee: 0,
  agentFee: 0,
})

// 编辑反显
watchEffect(() => {
  if (props.type.id) {
    // 如果编辑此项有值清空数组重新赋值，checkbox选中
    // 如果编辑此项无值list默认值，checkbox不选中
    props.showEditList.length
      ? ((list.value = []), (checkbox.value = true))
      : ((list.value = [{ firstValue: 0, agencyFee: 0, agentFee: 0 }]), (checkbox.value = false))
    props.showEditList.forEach((i) => {
      list.value.push({ firstValue: i[props.type.key], agencyFee: i.agencyFee, agentFee: i.agentFee })
    })
  }
})
// 中介费提点
const agencyInput = () => {
  getTotal('agencyFee')
}
// 代办费提点
const agentFeeInput = () => {
  getTotal('agentFee')
}
// 计算提点总数（公共）
const getTotal = (type) => {
  sumUp[type] = 0
  list.value.forEach((i) => {
    sumUp[type] += Number(i[type])
  })
}

// 新增
const addClick = () => {
  list.value.push({ firstValue: 0, agencyFee: 0, agentFee: 0 })
}
// 删除
const deleteClick = (index) => {
  sumUp.agencyFee = sumUp.agencyFee - list.value[index].agencyFee
  sumUp.agentFee = sumUp.agentFee - list.value[index].agentFee
  list.value.splice(index, 1)
}
watch(
  // 中介费提点总数
  () => sumUp.agencyFee,
  (nVal) => {
    checkbox.value && emit('agencySumUp', nVal, props.checkLabel, list.value)
  }
)
watch(
  // 代办费提点总数
  () => sumUp.agentFee,
  (nVal) => {
    checkbox.value && emit('agentSumUp', nVal, props.checkLabel, list.value)
  }
)
watch(
  // 选择类型为true显示提点总数
  () => checkbox.value,
  (nVal) => {
    if (nVal) {
      getTotal('agencyFee')
      getTotal('agentFee')
    } else {
      sumUp.agencyFee = 0
    }
    emit('agencySumUp', sumUp.agencyFee, props.checkLabel, list.value)
    emit('agentSumUp', sumUp.agentFee, props.checkLabel, list.value)
  }
)
</script>
<template>
  <div class="condition-card">
    <div class="jy-flex-row">
      <div class="jy-flex-row" style="margin-left: 362px; margin-bottom: 6px">
        <div style="width: 150px">中介费提点</div>
        <div style="width: 150px">代办费提点</div>
      </div>
    </div>
    <div class="jy-flex-row right-box">
      <div class="all_check">
        <el-checkbox v-model="checkbox" :label="checkLabel" />
      </div>
      <div class="first-input">
        <div class="init-box" v-for="(item, index) in list">
          {{ inputIfo.firstType }}
          {{ item[inputIfo.firstValue] }}
          <el-input :disabled="!checkbox" v-model="item.firstValue" v-number class="single-input" />
          <span class="unit">{{ inputIfo.firstUnit }}</span>
          <div class="input-box">
            <el-input :disabled="!checkbox" v-model="item.agencyFee" v-number="2" class="input" @blur="agencyInput">
              <template #append>%</template>
            </el-input>
            <el-input :disabled="!checkbox" v-model="item.agentFee" v-number="2" class="input" @blur="agentFeeInput">
              <template #append>%</template>
            </el-input>
            <el-button :disabled="!checkbox" v-if="index === 0" @click="addClick()">{{ buttonText }}</el-button>
            <el-button type="danger" v-if="index !== 0" @click="deleteClick(index)">删除</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.condition-card {
  margin-top: 10px;
}
.all_check {
  width: 200px;
  margin-top: 8px;
  text-align: center;
}

.right-box {
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
}
.first-input {
  margin-right: 20px;
  .init-box {
    display: flex;
    align-items: center;
    margin-top: 10px;
    .unit {
      margin: 0 10px 0 5px;
    }
  }
  .single-input {
    width: 100px;
  }
}

.input {
  width: 120px;
  margin-right: 10px;
}
</style>

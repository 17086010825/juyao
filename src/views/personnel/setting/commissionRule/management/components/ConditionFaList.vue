<!-- 新增提成规则-条件卡片-（学历，底薪，证书） -->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
const props = defineProps({
  type: {
    type: Object,
    default: () => {
      return {}
    },
  }, //判断新增或者编辑,返回两个字段is，key。id：规则id，key是每个数组前的小checkbox字段名称（每个部分字段不同）
  checkLabel: String, //选择框label
  listType: String, //数组枚举名称
  buttonText: {
    type: String,
    default: '添加条件',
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
const { initEnum, enumMap } = useEnum()

const list = ref([])
const checkbox = ref(false)
const sumUp = reactive({
  agencyFee: 0,
  agentFee: 0,
})
const subArr = ref([]) //提交数租

// 编辑反显
watchEffect(() => {
  console.log(7777777777777777, list.value)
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
  subArr.value = []
  list.value.forEach((i) => {
    if (i.checked) {
      sumUp[type] += Number(i[type])
      subArr.value.push(i)
    }
  })
}

// 数组中checkbox
const childCheck = (e) => {
  console.log('🚀 ~ file: ConditionFaList.vue:41 ~ childCheck ~ e:', e)
  getTotal('agencyFee')
  getTotal('agentFee')
  emit('agencySumUp', sumUp.agencyFee, props.checkLabel, subArr.value)
  emit('agentSumUp', sumUp.agentFee, props.checkLabel, subArr.value)
  console.log('🚀 ~ file: ConditionFaList.vue:46 ~ childCheck ~ sumUp.agencyFee:', sumUp.agencyFee, props.checkLabel)
}

// 限制数字不大于100
// const inputClick = (index) => {
//   // console.log('🚀 ~ file: ConditionFaList.vue:50 ~ inputClick ~ e,index:', e, index)
//   const num = Number(list.value[index].agencyFee)
//   if (num > 100) {
//     list.value[index].agencyFee = 0
//   }
// }

watch(
  // 中介费提点总数
  () => sumUp.agencyFee,
  (nVal) => {
    checkbox.value && emit('agencySumUp', nVal, props.checkLabel, subArr.value)
    console.log('🚀 ~ file: ConditionFaList.vue:54 ~ nVal:', nVal)
  }
)
watch(
  // 代办费提点总数
  () => sumUp.agentFee,
  (nVal) => {
    checkbox.value && emit('agentSumUp', nVal, props.checkLabel, subArr.value)
  }
)
watch(
  // 最左侧大项checkbox监听
  // 选择类型为true显示提点总数
  () => checkbox.value,
  (nVal) => {
    if (nVal) {
      getTotal('agencyFee')
      getTotal('agentFee')
    } else {
      sumUp.agencyFee = 0
      sumUp.agentFee = 0
    }
    emit('agencySumUp', sumUp.agencyFee, props.checkLabel, subArr.value)
    emit('agentSumUp', sumUp.agentFee, props.checkLabel, subArr.value)
  }
)
// 初始化列表
if (props.listType === 'salaries') {
  list.value = [
    { checked: false, agencyFee: 0, agentFee: 0, label: '有', code: 1 },
    { checked: false, agencyFee: 0, agentFee: 0, label: '无', code: 0 },
  ]
} else {
  setTimeout(() => {
    const arr = enumMap.value[props.listType]
    //编辑反显，反之直接赋值数组
    if (props.type.id) {
      // 有选中数组最左侧大项checkbox为true
      props.showEditList.length ? (checkbox.value = true) : (checkbox.value = false)
      props.showEditList.forEach((j) => {
        arr.forEach((i) => {
          if (j[props.type.key] === i.code) {
            i.checked = true
            i.agencyFee = j.agencyFee
            i.agentFee = j.agentFee
          } else {
            i.checked = false
            i.agencyFee = 0
            i.agentFee = 0
          }
        })
      })
    } else {
      arr.forEach((i) => {
        i.checked = false
        i.agencyFee = 0
        i.agentFee = 0
      })
    }

    list.value = arr
  }, 1000)
}

initEnum()
</script>
<template>
  <div class="condition-list">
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
          <div class="init-checkbox">
            <el-checkbox v-model="item.checked" :label="item.label" @change="childCheck" />
          </div>
          <div>
            <div class="input-box">
              <el-input :disabled="!checkbox" v-model="item.agencyFee" v-number="2" class="input" @blur="agencyInput">
                <template #append>%</template>
              </el-input>
              <el-input :disabled="!checkbox" v-model="item.agentFee" v-number="2" class="input" @blur="agentFeeInput">
                <template #append>%</template>
              </el-input>
            </div>
            <div v-if="item.agencyFee > 100 || item.agentFee > 100" class="tip">数字区间在0-100</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.condition-list {
  margin-top: 10px;
}
.all_check {
  width: 200px;
  margin-top: 8px;
  text-align: center;
}
.init-checkbox {
  width: 145px;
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
.tip {
  color: red;
}
</style>

<!--
 * @Description:税款计算器
 * @Date: 2023-01-09 16:49:05
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-16 13:09:26
 * @FilePath: \juyao-platform\src\components\calculator\tax.vue
-->
<script lang="ts" setup>
const props = defineProps({
  area: Number,
  total: Number,
})
const defaultValue = () => {
  return {
    type: null,
    only: 2,
    ownershipYear: 3,
    first: 1,
    buildArea: props.area || 0,
    totalMoney: props.total || 0,
  }
}
const state = reactive({
  loading: false,
  // TODO：数组均为后端返回枚举
  onlyList: [
    { name: '唯一', code: 1 },
    { name: '不唯一', code: 2 },
  ],
  tradingList: [
    { name: '不足两年', code: 1 },
    { name: '二到五年（包括两年，包括五年）', code: 2 },
    { name: '超过五年', code: 3 },
  ],
  orFirstList: [
    { name: '第一套', code: 1 },
    { name: '第二套', code: 2 },
    { name: '第三套及以上', code: 3 },
  ],
  typeList: [
    { code: 1, name: '购买' },
    { code: 2, name: '继承' },
    { code: 3, name: '赠予' },
    { code: 4, name: '夫妻约定' },
  ],
  form: defaultValue(),
  combined: 0, // 合计
  deedTax: 0, // 契税
  valueAddedTax: 0, // 增值税
  personalTax: 0, // 个税
  printing: 0, //印花税
})
const reset = () => {
  state.form = defaultValue()
  state.form.buildArea = props.area
  state.form.totalMoney = props.total
}
/* 计算 */
const saveFun = () => {
  state.loading = true
  const form = Object.assign({}, state.form)
  switch (state.form.type) {
    // 购买
    case 1:
      purchase()
      break
    // 继承
    case 2:
      inherit()
      break
    // 赠予
    case 3:
      gift()
      break
    // 夫妻约定
    case 4:
      gift()
  }
  state.loading = false
}
/* 购买 */
const purchase = () => {
  state.combined = 0
  // 第一套
  if (state.form.first === 1) {
    if (state.form.buildArea < 90) {
      state.deedTax = state.form.totalMoney * 10000 * 0.01
    } else {
      state.deedTax = state.form.totalMoney * 10000 * 0.015
    }
  }
  // 第二套
  if (state.form.first === 2) {
    if (state.form.buildArea < 90) {
      console.log('契税1%')
      state.deedTax = state.form.totalMoney * 10000 * 0.01
    } else {
      console.log('契税2%')
      state.deedTax = state.form.totalMoney * 10000 * 0.02
    }
  }
  // 第三套以上
  if (state.form.first === 3) {
    console.log('契税3%')
    state.deedTax = state.form.totalMoney * 10000 * 0.03
  }
  // 产权年限小于2年
  if (state.form.ownershipYear < 2) {
    console.log('个人所得税1%,增值税5.3%')
    state.personalTax = state.form.totalMoney * 10000 * 0.01
    state.valueAddedTax = state.form.totalMoney * 10000 * 0.053
  }
  // 产权年限大于2年小于5年
  if (state.form.ownershipYear >= 2 && state.form.ownershipYear <= 5) {
    console.log('个人所得税1%')
    state.personalTax = state.form.totalMoney * 10000 * 0.01
  }
  // 产权年限大于5年
  if (state.form.ownershipYear > 5) {
    // 唯一住房
    if (state.form.only === 1) {
      console.log('个人所得税1%')
      state.personalTax = state.form.totalMoney * 10000 * 0.01
    }
  }
  state.combined =
    state.deedTax + state.valueAddedTax + state.personalTax + state.printing
}

/* 继承 */
const inherit = () => {
  state.deedTax = 0
  state.personalTax = 0
  state.valueAddedTax = 0
  state.printing = state.form.totalMoney * 10000 * 0.000005
  state.combined = state.printing
}
/* 赠予 */
const gift = () => {
  state.valueAddedTax = 0
  state.personalTax = 0
  state.printing = state.form.totalMoney * 10000 * 0.000005
  state.deedTax = state.form.totalMoney * 10000 * 0.0305
  state.combined = state.printing + state.deedTax
}
</script>
<template>
  <div v-loading="state.loading" class="wrap">
    <main>
      <el-form ref="form" :model="state.form" label-width="100px">
        <el-form-item label="方式" prop="type">
          <el-select
            v-model="state.form.type"
            style="width: 100%"
            placeholder="请选择"
          >
            <el-option
              v-for="item in state.typeList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="房屋总价" prop="totalMoney">
          <el-input v-model="state.form.totalMoney" v-number="2" clearable>
            <template #append>万元</template>
          </el-input>
        </el-form-item>
        <el-form-item label="面积" prop="buildArea">
          <el-input v-model="state.form.buildArea" v-number="2" clearable>
            <template #append>平方米</template>
          </el-input>
        </el-form-item>
        <el-form-item label="套数" prop="first">
          <el-select
            v-model="state.form.first"
            style="width: 100%"
            placeholder="请选择"
          >
            <el-option
              v-for="item in state.orFirstList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="产权" prop="ownershipYear">
          <el-select
            v-model="state.form.ownershipYear"
            style="width: 100%"
            placeholder="请选择"
          >
            <el-option
              v-for="item in state.tradingList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="卖房家庭唯一" prop="only">
          <el-select
            v-model="state.form.only"
            style="width: 100%"
            placeholder="请选择"
          >
            <el-option
              v-for="item in state.onlyList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div style="text-align: right">
        <el-button @click="reset">清空</el-button>
        <el-button type="primary" @click="saveFun">计算</el-button>
      </div>
    </main>
    <aside>
      <div>印花税：{{ state.printing || 0.0 }}元</div>
      <div>契税：{{ state.deedTax || 0.0 }}元</div>
      <div>个人所得税：{{ state.personalTax || 0.0 }}元</div>
      <div>增值税：{{ state.valueAddedTax || 0.0 }}元</div>
      <div>合计：{{ state.combined || 0.0 }}元</div>
    </aside>
  </div>
</template>
<style scoped lang="scss">
.wrap {
  border: 1px solid #dfe4ed;
  border-top: none;
  display: flex;
  background-color: #e4e7ec;
  main {
    padding: 15px 15px 50px;
    background-color: #fff;
  }
  aside {
    padding: 30px 40px;
    height: 100%;
    flex-grow: 1;
    text-align: left;
    display: flex;
    flex-direction: column;
    grid-gap: 20px;
  }
}
</style>

<!--
 * @Description:税款计算器
 * @Date: 2023-01-09 16:49:05
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-09 16:56:47
 * @FilePath: \juyao-platform\src\components\calculator\tax.vue
-->
<script lang="ts" setup>
const props = defineProps({
  area: Number,
  total: Number,
})
const defaultValue = () => {
  return {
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
    { name: '满五年', code: 1 },
    { name: '满二年', code: 2 },
    { name: '不满二年', code: 3 },
  ],
  orFirstList: [
    { name: '首套', code: 1 },
    { name: '二套', code: 2 },
    { name: '三套', code: 3 },
  ],
  form: defaultValue(),
  combined: '', // 合计
  deedTax: '', // 契税
  valueAddedTax: '', // 增值税
  personalTax: '', // 个税
})
const reset = () => {
  state.form = defaultValue()
  state.form.buildArea = props.area
  state.form.totalMoney = props.total
}
// 计算
const saveFun = () => {
  state.loading = true
  const form = Object.assign({}, state.form)
  form.totalMoney = form.totalMoney * 10000
  // TODO:走接口
  // taxToolBox(form)
  //   .then((res) => {
  //     this.loading = false
  //     if (res.code === 200) {
  //       this.combined = res.data.combined // 合计
  //       this.deedTax = res.data.deedTax // 契税
  //       this.valueAddedTax = res.data.valueAddedTax // 增值税
  //       this.personalTax = res.data.personalTax // 个税
  //     }
  //   })
  //   .catch((_) => {
  //     this.loading = false
  //   })
}
</script>
<template>
  <div v-loading="state.loading" class="wrap">
    <main>
      <el-form ref="form" :model="state.form" label-width="100px">
        <el-form-item label="卖房家庭唯一" prop="only">
          <el-select v-model="state.form.only" style="width: 100%" placeholder="请选择">
            <el-option v-for="item in state.onlyList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="距离上次交易" prop="ownershipYear">
          <el-select v-model="state.form.ownershipYear" style="width: 100%" placeholder="请选择">
            <el-option v-for="item in state.tradingList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="买房家庭首套" prop="first">
          <el-select v-model="state.form.first" style="width: 100%" placeholder="请选择">
            <el-option v-for="item in state.orFirstList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="房屋面积" prop="buildArea">
          <el-input v-model="state.form.buildArea" type="number" placeholder clearable>
            <template #append>平方米</template>
          </el-input>
        </el-form-item>
        <el-form-item label="房屋总价" prop="totalMoney">
          <el-input v-model="state.form.totalMoney" type="number" placeholder clearable>
            <template #append>万元</template>
          </el-input>
        </el-form-item>
      </el-form>
      <div style="text-align: right">
        <el-button @click="reset">清空</el-button>
        <el-button type="primary" @click="saveFun">计算</el-button>
      </div>
    </main>
    <aside>
      <div>合计：{{ state.combined || 0.0 }}元</div>
      <div>契税：{{ state.deedTax || 0.0 }}元</div>
      <div>个税：{{ state.personalTax || 0.0 }}元</div>
      <div>增值税：{{ state.valueAddedTax || 0.0 }}元</div>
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

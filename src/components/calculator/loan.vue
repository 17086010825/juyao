<!--
 * @Description: 贷款计算器
 * @Date: 2023-01-09 14:50:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-09 16:48:01
 * @FilePath: \juyao-platform\src\components\calculator\loan.vue
-->
<script lang="ts" setup>
const state = reactive({
  form: {
    loanType: '1', // 贷款类型
    formulaMode: 1, // 计算方式
    unitPrice: '', // 元/平米
    meters: '', // 平米
    percent: '', // 贷款比例
    loanMoney: '', // 贷款总额
    years: 20, // 按揭期数
    rate: 1, // 利率下拉选
    interest: 4.9,
    repaymentMode: '1', // 还款方式
  },
  // 公积金贷款
  form1: {
    loanType: '1', // 贷款类型
    formulaMode: 1, // 计算方式
    unitPrice: '', // 元/平米
    meters: '', // 平米
    percent: '', // 贷款比例
    loanMoney: '', // 贷款总额
    years: 20, // 按揭期数
    interest: 3.23,
    repaymentMode: '1', // 还款方式
  },
  settlement: null,
  // TODO:后端返回------------
  // 还款方式
  refundMode: [
    { name: '等额本息', code: '1' },
    { name: '等额本金', code: '2' },
  ],
  // 利率
  rateList: [
    { name: '无折扣', code: 1 },
    { name: '1.5倍', code: 1.5 },
    { name: '1.25倍', code: 1.25 },
    { name: '1.2倍', code: 1.2 },
    { name: '1.15倍', code: 1.15 },
    { name: '1.1倍', code: 1.1 },
    { name: '1.05倍', code: 1.05 },
    { name: '9折', code: 0.9 },
    { name: '8.5折', code: 0.85 },
    { name: '7折', code: 0.7 },
  ],
  // 计算方式
  formulaModeList: [
    { name: '按总价计算', code: 1 },
    { name: '按单价计算', code: 2 },
  ],
  // 按揭期数
  mortgageList: [
    {
      name: '1年 12期',
      code: 1,
    },
    {
      name: '2年 24期',
      code: 2,
    },
    {
      name: '3年 36期',
      code: 3,
    },
    {
      name: '4年 48期',
      code: 4,
    },
    {
      name: '5年 60期',
      code: 5,
    },
    {
      name: '6年 72期',
      code: 6,
    },
    {
      name: '7年 84期',
      code: 7,
    },
    {
      name: '8年 96期',
      code: 8,
    },
    {
      name: '9年 108期',
      code: 9,
    },
    {
      name: '10年 120期',
      code: 10,
    },
    {
      name: '11年 132期',
      code: 11,
    },
    {
      name: '12年 144期',
      code: 12,
    },
    {
      name: '13年 156期',
      code: 13,
    },
    {
      name: '14年 168期',
      code: 14,
    },
    {
      name: '15年 180期',
      code: 15,
    },
    {
      name: '16年 192期',
      code: 16,
    },
    {
      name: '17年 204期',
      code: 17,
    },
    {
      name: '18年 216期',
      code: 18,
    },
    {
      name: '19年 228期',
      code: 19,
    },
    {
      name: '20年 240期',
      code: 20,
    },
    {
      name: '25年 300期',
      code: 25,
    },
    {
      name: '30年 360期',
      code: 30,
    },
  ],
  // -----------------------
  arrList: [],
  loading: false,
  btnLoad: false,
  loanMoney: '', // 贷款总额
  totalMoney: '', // 还款总额
  totalInterests: '', // 利息总额
})
// 商业贷款更改利率
const changeFun1 = (val) => {
  state.form.interest = (4.9 * val).toFixed(4)
}
// 清空
const clearFun = (form) => {
  form.loanMoney = ''
  form.unitPrice = '' // 元/平米
  form.meters = '' // 平米
  form.percent = '' // 贷款比例
  state.settlement = ''
  getLoanMoney(3)
}
// 获单价值
const getLoanMoney = (type) => {
  // 1：公积金贷款 2：商业贷款
  state.settlement = null
  switch (type) {
    case 1:
      state.settlement =
        ((state.form.unitPrice as any) * (state.form.meters as any) * ((state.form.percent as any) / 100)) / 10000
      break
    case 2:
      state.settlement =
        ((state.form1.unitPrice as any) * (state.form1.meters as any) * ((state.form1.percent as any) / 100)) / 10000
      break
  }
}
// 公积金贷款
const mortgageFun = (val) => {
  if (val < 6) {
    state.form1.interest = 2.75
  } else {
    state.form1.interest = 3.25
  }
}
// 计算
const calculateFun = (formObj, flag) => {
  // var form = Object.assign({}, formObj)
  // var funName
  // 等额本金
  // TODO:调用接口
  // if (form.repaymentMode == 2) {
  //   funName = equalPrincipal
  // } else {
  //   funName = equalPrincipalAndInterest
  // }
  // // 按单价计算
  // if (form.formulaMode == 2) {
  //   // 商业贷款
  //   if (flag == '1') {
  //     form.loanMoney = state.loanMoneyFun
  //   } else {
  //     form.loanMoney = state.loanMoneyFun1
  //   }
  // }
  // form.loanMoney = form.loanMoney * 10000
  // state.btnLoad = true
  // funName(form)
  //   .then((res) => {
  //     state.btnLoad = false
  //     if (res.code === 200) {
  //       state.loanMoney = form.loanMoney
  //       state.totalMoney = res.data.totalMoney
  //       state.totalInterests = res.data.totalInterests
  //       var arrList = res.data.detail ? res.data.detail : []
  //       // temp[][0]为每月还款本金 temp[][1]为每月还款利息 temp[][2]为每月还款总额 temp[][3]剩余本金
  //       // private double detail[][];  //每月还款详情
  //       state.arrList = []
  //       arrList.forEach((e, index) => {
  //         state.arrList[index] = { one: e[2], two: e[1], three: e[0], four: e[3] }
  //       })
  //     }
  //   })
  //   .catch((_) => {
  //     state.btnLoad = false
  //   })
}

// const loanMoneyFun = computed(() => {
//   return ((state.form.unitPrice as any) * (state.form.meters as any) * ((state.form.percent as any) / 100)) / 10000
// })
// const loanMoneyFun1 = computed(() => {
//   return ((state.form1.unitPrice as any) * (state.form1.meters as any) * ((state.form1.percent as any) / 100)) / 10000
// })
watch(
  () => [state.form.unitPrice, state.form.meters, state.form.percent],
  (price, meters, percent) => {
    if (price && meters && percent) {
      state.settlement =
        ((state.form.unitPrice as any) * (state.form.meters as any) * ((state.form.percent as any) / 100)) / 10000
    }
  }
)
watch(
  () => [state.form1.unitPrice, state.form1.meters, state.form1.percent],
  (price, meters, percent) => {
    if (price && meters && percent) {
      state.settlement = ((price as any) * (meters as any) * ((percent as any) / 100)) / 10000
    }
  }
)
</script>
<template>
  <header class="wrap">
    <main>
      <el-form label-width="100px">
        <el-form-item label="贷款类型">
          <el-radio v-model="state.form.loanType" label="1">商业贷款</el-radio>
          <el-radio v-model="state.form.loanType" label="2">公积金贷款</el-radio>
          <!-- <el-radio v-model="form.loanType" label="3">组合贷款</el-radio> -->
        </el-form-item>
        <!-- 商业贷款 -->
        <div v-if="state.form.loanType === '1'">
          <el-form-item label="计算方式">
            <el-select v-model="state.form.formulaMode" placeholder="请选择" class="hz-w100p">
              <el-option v-for="item in state.formulaModeList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="state.form.formulaMode == 1" label="贷款总额">
            <el-input v-model="state.form.loanMoney" type="number" placeholder clearable>
              <template #append>万元</template>
            </el-input>
          </el-form-item>
          <el-form-item v-if="state.form.formulaMode == 2" label="单价">
            <div class="flex-row append-css">
              <el-input v-model="state.form.unitPrice" placeholder class="input1">
                <template #append>元/平米</template>
              </el-input>
              x
              <el-input v-model="state.form.meters" placeholder class="input2">
                <template #append>平米</template>
              </el-input>
              x
              <el-input v-model="state.form.percent" placeholder class="input3">
                <template #append>%</template>
              </el-input>
              =
              <el-input v-model="state.settlement" disabled placeholder class="input4" @focus="getLoanMoney(1)">
                <template #append>万元</template>
              </el-input>
            </div>
          </el-form-item>
          <el-form-item label="按揭期数" >
            <el-select v-model="state.form.years" class="hz-w100p" placeholder="请选择">
              <el-option v-for="item in state.mortgageList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
          <el-form-item label="用户选择" >
            <div class="flex-row">
              <el-select v-model="state.form.rate" placeholder="请选择" @change="changeFun1">
                <el-option v-for="item in state.rateList" :key="item.code" :label="item.name" :value="item.code" />
              </el-select>
              <el-input v-model="state.form.interest" placeholder clearable>
                <template #append>%</template>
              </el-input>
            </div>
          </el-form-item>
          <el-form-item label="还款方式" prop="repaymentMode">
            <el-select v-model="state.form.repaymentMode" style="width: 100%" placeholder="请选择">
              <el-option v-for="item in state.refundMode" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
          <div style="text-align: center">
            <el-button @click="clearFun(state.form)">清空</el-button>
            <el-button type="primary" :loading="state.btnLoad" @click="calculateFun(state.form, '1')">计算</el-button>
            <!-- TODO:导出后续加上 -->
            <!-- <el-button type="primary" @click="singlePage('table-id')">导出结果列表</el-button> -->
          </div>
        </div>
        <!-- 公积金贷款 -->
        <div v-if="state.form.loanType === '2'">
          <el-form-item label="计算方式" >
            <el-select v-model="state.form1.formulaMode" placeholder="请选择">
              <el-option v-for="item in state.formulaModeList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
          <el-form-item v-show="state.form1.formulaMode == 1" label="贷款总额" >
            <el-input v-model="state.form1.loanMoney" type="number"  clearable>
              <template #append>万元</template>
            </el-input>
          </el-form-item>
          <el-form-item v-show="state.form1.formulaMode == 2" label="单价" >
            <div class="flex-row append-css">
              <el-input v-model="state.form1.unitPrice" type="number"  class="input1">
                <template #append>元/平米</template>
              </el-input>
              x
              <el-input v-model="state.form1.meters" type="number"  class="input2">
                <template #append>平米</template>
              </el-input>
              x
              <el-input v-model="state.form1.percent" type="number"  class="input3">
                <template #append>%</template>
              </el-input>
              =
              <el-input v-model="state.settlement" placeholder class="input4" disabled @focus="getLoanMoney(1)">
                <template #append>万元</template>
              </el-input>
            </div>
          </el-form-item>
          <el-form-item label="按揭期数" >
            <el-select v-model="state.form1.years" placeholder="请选择" @change="mortgageFun">
              <el-option v-for="item in state.mortgageList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
          <el-form-item label="利率" >
            <el-input v-model="state.form1.interest" placeholder clearable disabled>
              <template #append>%</template>
            </el-input>
          </el-form-item>
          <el-form-item label="还款方式" prop="repaymentMode">
            <el-select v-model="state.form1.repaymentMode" style="width: 100%" placeholder="请选择">
              <el-option v-for="item in state.refundMode" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
          <div style="text-align: right">
            <el-button size="mini" type="primary" :loading="state.btnLoad"
              @click="calculateFun(state.form1, '2')">计算</el-button>
            <!-- TODO:导出后续加上 -->
            <!-- <el-button size="mini" type="primary" @click="singlePage('table-id')">导出结果列表</el-button> -->
            <el-button size="mini" type="text" @click="clearFun(state.form1)">清空</el-button>
          </div>
        </div>
      </el-form>
    </main>
    <aside>
      <header>
        <div>贷款总额：{{ state.loanMoney }}元</div>
        <div>还款总额：{{ state.totalMoney }}元</div>
        <div>利息总额：{{ state.totalInterests }}元</div>
      </header>
      <div id="table-id">
        <el-table v-loading="state.loading" :data="state.arrList" element-loading-text="拼命加载中" fit stripe
          class="hz-house-table" height="350px">
          <el-table-column align="center" prop="typeName" label="期次" width="80px">
            <template #default="scope">{{ scope.$index + 1 }}</template>
          </el-table-column>
          <el-table-column align="center" prop="one" label="月供（元）" />
          <el-table-column align="center" prop="two" label="偿还利息（元）">
            <template #default="{ row }">
              {{ row.two || 0.0 }}
            </template>
          </el-table-column>
          <el-table-column align="center" prop="three" label="偿还本金（元）">
            <template #default="{ row }">
              {{ row.three || 0.0 }}
            </template>
          </el-table-column>
          <el-table-column align="center" prop="four" label="剩余本金（元）">
            <template #default="{ row }">
              {{ row.four || 0.0 }}
            </template>
          </el-table-column>
        </el-table>
      </div>
    </aside>
  </header>
</template>
<style scoped lang="scss">
.wrap {
  border: 1px solid #dfe4ed;
  border-top: none;
  display: grid;
  grid-template-columns: 700px 1fr;

  main {
    padding: 15px 15px 50px;
    background-color: #fff;
  }

  aside {
    text-align: left;
    display: flex;
    flex-direction: column;

    header {
      flex-grow: 1;
      background-color: #e4e7ec;
      padding: 20px 40px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 10px;
    }
  }
}

.flex-row {
  display: flex;
}

.append-css {
  .el-input-group__append {
    padding: 0 3px;
  }

  .el-input__inner {
    padding: 0 3px;
  }

  .input1 {
    width: 140px;
  }

  .input2 {
    width: 120px;
  }

  .input3 {
    width: 100px;
  }

  .input4 {
    width: 140px;
  }
}
</style>

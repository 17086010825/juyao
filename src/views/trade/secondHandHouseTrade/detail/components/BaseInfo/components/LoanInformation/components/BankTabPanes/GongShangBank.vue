<!--
 * @Author: bowen
 * @Date: 2023-02-06 20:12:42
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-07 16:15:15
 * @Description: 工商银行
-->
<script setup lang="ts">
import { checkIdCard } from '@/utils/form'

const emits = defineEmits(['close'])

const form = reactive({
  id: '',
  cisName: '', // 客户姓名
  assureMeans: '', // 担保方式 1信用,2保证,3抵押,4质押
  birthDatStr: '', // 出生日期 2021-12-12
  buildingAddress: '', // 房屋地址
  moundNo: '', // 丘地号
  buildingArea: '', // 建筑面积
  cardNo: '', // 证件号码
  cardType: '', // 证件类型
  combType: '', // 是否组合贷款
  contractCode: '', // 合同编号
  downPayment: '', // 首付款金额
  entrustAmount: '', // 公积金部分金额
  houseCount: '', // 房屋套数
  loanAmount: '', // 贷款金额
  loanTimeLimit: '', // 贷款期限
  relCardNo: '', // 关联人证件号码
  relCardType: '', // 关联人证件类型
  relCisname: '', // 关联人姓名
  relRelationDefId: '', // 关联人种类
  sex: '', // 性别
  totalAmt: '', // 房屋交易总价
  productType: '', // 产品类型
})
const rules = reactive({
  cisName: [{ required: true, message: '请输入', trigger: 'blur' }],
  assureMeans: [{ required: true, message: '请选择', trigger: 'change' }],
  birthDatStr: [{ required: true, message: '请选择', trigger: 'change' }],
  buildingAddress: [{ required: true, message: '请输入', trigger: 'blur' }],
  moundNo: [{ required: true, message: '请输入', trigger: 'blur' }],
  buildingArea: [{ required: true, message: '请输入', trigger: 'blur' }],
  cardNo: [
    { required: true, message: '请输入', trigger: 'blur' },
    {
      validator: checkIdCard,
      trigger: 'change',
    },
  ],
  cardType: [{ required: true, message: '请选择', trigger: 'change' }],
  combType: [{ required: true, message: '请选择', trigger: 'change' }],
  contractCode: [{ required: true, message: '请输入', trigger: 'blur' }],
  downPayment: [{ required: true, message: '请输入', trigger: 'blur' }],
  entrustAmount: [{ required: true, message: '请输入', trigger: 'blur' }],
  houseCount: [{ required: true, message: '请输入', trigger: 'blur' }],
  loanAmount: [{ required: true, message: '请输入', trigger: 'blur' }],
  loanTimeLimit: [{ required: true, message: '请输入', trigger: 'blur' }],
  relCardNo: [
    {
      required: false,
      validator: checkIdCard,
      trigger: 'change',
    },
  ],
  // relCardType: [{ required: true, message: '请选择', trigger: 'change' }],
  // relCisname: [{ required: true, message: '请输入', trigger: 'blur' }],
  // relRelationDefId: [{ required: true, message: '请选择', trigger: 'change' }],
  sex: [{ required: true, message: '请选择', trigger: 'change' }],
  totalAmt: [{ required: true, message: '请输入', trigger: 'blur' }],
  productType: [{ required: true, message: '请选择', trigger: 'change' }],
})
const dict = reactive({
  sex: [],
  cardTypes: [],
  assureMeans: [],
  relations: [],
  productTypes: [],
})
</script>

<template>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>贷款信息</div>
  </div>
  <!-- 表单 -->
  <el-form ref="form" :model="form" label-width="245px" :rules="rules">
    <el-row :gutter="64" type="flex" justify="start" class="form-content">
      <el-col :span="24">
        <el-form-item label="客户姓名:" prop="cisName">
          <el-input v-model="form.cisName" placeholder="请输入姓名" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="性别:" prop="sex">
          <el-select v-model="form.sex" placeholder="请选择性别" clearable style="width: 280px">
            <el-option v-for="item in dict.sex" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="出生日期:" prop="birthDatStr">
          <el-date-picker
            v-model="form.birthDatStr"
            value-format="yyyy-MM-dd"
            type="date"
            placeholder="请选择出生日期"
            class="date-css"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="证件类型:" prop="cardType">
          <el-select v-model="form.cardType" placeholder="请选择证件类型" style="width: 280px">
            <el-option v-for="item in dict.cardTypes" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="证件号码:" prop="cardNo">
          <el-input v-model="form.cardNo" placeholder="请输入证件号码" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="贷款金额:" prop="loanAmount">
          <el-input v-model="form.loanAmount" v-number="2" placeholder="请输入贷款金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="贷款期限:" prop="loanTimeLimit">
          <el-input v-model="form.loanTimeLimit" v-number="0" placeholder="请输入贷款期限">
            <template #append>年</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="是否公积金组合贷款:" prop="combType">
          <el-select v-model="form.combType" placeholder="请选择是否公积金组合贷款" style="width: 280px">
            <el-option label="是" :value="1" />
            <el-option label="否" :value="0" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="担保方式:" prop="assureMeans">
          <el-select v-model="form.assureMeans" placeholder="请选择担保方式" clearable style="width: 280px">
            <el-option v-for="item in dict.assureMeans" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋交易总价:" prop="totalAmt">
          <el-input v-model="form.totalAmt" v-number="2" placeholder="请输入房屋交易总价" class="after-css1">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋套数:" prop="houseCount">
          <el-input v-model="form.houseCount" v-number="0" placeholder="请输入房屋套数">
            <template #append>套</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="首付款金额:" prop="downPayment">
          <el-input v-model="form.downPayment" v-number="2" placeholder="请输入首付款金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="公积金部分金额:" prop="entrustAmount">
          <el-input v-model="form.entrustAmount" v-number="2" placeholder="请输入公积金部分金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="丘地号:" prop="moundNo">
          <el-input v-model="form.moundNo" placeholder="请输入丘地号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋地址:" prop="buildingAddress">
          <el-input v-model="form.buildingAddress" placeholder="请输入房屋地址" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="建筑面积:" prop="buildingArea">
          <el-input v-model="form.buildingArea" v-number="2" placeholder="请输入房屋建筑面积" class="after-css3">
            <template #append>㎡</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="合同编号:" prop="contractCode">
          <el-input v-model="form.contractCode" placeholder="请输入合同编号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="关联人姓名:" prop="relCisname">
          <el-input v-model="form.relCisname" placeholder="请输入姓名" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="关联人证件类型:" prop="relCardType">
          <el-select v-model="form.relCardType" placeholder="请选择证件类型" style="width: 280px">
            <el-option v-for="item in dict.cardTypes" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="关联人证件号码:" prop="relCardNo">
          <el-input v-model="form.relCardNo" placeholder="请输入证件号码" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="关联人种类:" prop="relRelationDefId">
          <el-select v-model="form.relRelationDefId" placeholder="请选择证件类型" style="width: 280px">
            <el-option v-for="item in dict.relations" :key="item.code" :label="item.desc" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产品类型:" prop="productType">
          <el-select v-model="form.productType" placeholder="请选择证件类型" style="width: 280px">
            <el-option v-for="item in dict.productTypes" :key="item.code" :label="item.desc" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
  <div class="jy-justify-end">
    <el-button @click="emits('close')">取 消</el-button>
    <el-button type="primary">确 定</el-button>
  </div>
</template>

<style lang="scss" scoped>
.tit-css {
  margin-top: 32px;
  margin-bottom: 40px;
  height: 48px;
  background: #f2f5f7;
  border-radius: 2px;
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
  line-height: 24px;
  padding: 0 24px;
  .line {
    width: 4px;
    height: 16px;
    background: #3370ff;
    border-radius: 1px;
    margin-right: 12px;
  }
}
</style>

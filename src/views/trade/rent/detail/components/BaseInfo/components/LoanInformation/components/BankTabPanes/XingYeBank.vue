<!--
 * @Author: bowen
 * @Date: 2023-02-06 20:13:01
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-07 16:14:05
 * @Description: 兴业银行
-->
<script setup lang="ts">
import { checkIdCard, checkTel } from '@/utils/form'

const emits = defineEmits(['close'])
const form = reactive({
  id: '',
  identTp: 0, // 关联证件类型
  prsnTp: '01', // 人员类型
  cstNm: '', // 客户姓名
  identNo: '', // 证件号码
  martSt: '', // 婚姻状况
  mblNo: '', // 手机号码

  relPrsnTp: '', // 关联人-人员类型
  relCstNm: '', // 关联人-客户姓名
  relIdentTp: 0, // 关联证件类型
  relIdentNo: '', // 关联人-证件号码
  relMartSt: '', // 关联人-婚姻状况
  relMblNo: '', // 关联人-手机号码

  aplyAmt: '', // 贷款金额
  prchsdTotPrc: '', // 房屋总价
  contractCode: '', // 合同编号
  aplyTrm: '', // 贷款期限
  cmbLoanFlg: '', // 是否公积金组合贷款
  acptInstCd: '', // 受理机构
  esttAdr: '', // 房屋地址
  moundNo: '', // 丘地号
  consArea: '', // 建筑面积
})
const rules = reactive({
  aplyAmt: [{ required: true, message: '请输入', trigger: 'blur' }],
  prchsdTotPrc: [{ required: true, message: '请输入', trigger: 'blur' }],
  contractCode: [{ required: true, message: '请输入', trigger: 'blur' }],
  aplyTrm: [{ required: true, message: '请输入', trigger: 'blur' }],
  cmbLoanFlg: [{ required: true, message: '请输入', trigger: 'change' }],
  esttAdr: [{ required: true, message: '请输入', trigger: 'blur' }],
  moundNo: [{ required: true, message: '请输入', trigger: 'blur' }],
  consArea: [{ required: true, message: '请输入', trigger: 'blur' }],
})

const enums = reactive({
  acpInsCd: [],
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
    <div class="small-tit">基本信息</div>
    <el-row :gutter="64" type="flex" justify="start" class="form-content">
      <el-col :span="12">
        <el-form-item
          label="人员类型"
          prop="prsnTp"
          :rules="{
            required: true,
            message: '请选择人员类型',
            trigger: 'change',
          }"
        >
          <el-select v-model="form.prsnTp" placeholder="请选择人员类型" style="width: 280px">
            <el-option label="主申请人" value="01" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="客户姓名:"
          prop="cstNm"
          :rules="{
            required: true,
            message: '请输入客户姓名',
            trigger: 'blur',
          }"
        >
          <el-input v-model="form.cstNm" placeholder="请输入客户姓名" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="身份证号:"
          prop="identNo"
          :rules="[
            { required: true, message: '请输入身份证号', trigger: 'blur' },
            { validator: checkIdCard, trigger: 'change' },
          ]"
        >
          <el-input v-model.trim="form.identNo" placeholder="请输入身份证号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="婚姻状况:"
          prop="martSt"
          :rules="{
            required: true,
            message: '请选择婚姻状况',
            trigger: 'change',
          }"
        >
          <el-select v-model="form.martSt" placeholder="请选择婚姻状况" style="width: 280px">
            <el-option label="再婚" value="Z" />
            <el-option label="丧偶" value="W" />
            <el-option label="未婚" value="S" />
            <el-option label="已婚" value="M" />
            <el-option label="复婚" value="F" />
            <el-option label="离异" value="D" />
            <el-option label="其他/未说明" value="0" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="手机号码:"
          prop="mblNo"
          :rules="[
            { required: true, message: '请输入手机号码', trigger: 'blur' },
            { validator: checkTel, trigger: 'change' },
          ]"
        >
          <el-input v-model.trim="form.mblNo" placeholder="请输入手机号码" />
        </el-form-item>
      </el-col>
    </el-row>
    <div class="dash-br" />
    <div class="small-tit">关联人信息</div>
    <el-row :gutter="64" type="flex" justify="start" class="form-content">
      <el-col :span="12">
        <el-form-item label="人员类型" prop="relPrsnTp">
          <el-select v-model="form.relPrsnTp" placeholder="请选择人员类型" style="width: 280px">
            <el-option label="主申请人配偶" value="02" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="客户姓名:"
          prop="relCstNm"
          :rules="[{ required: !!form.relPrsnTp, message: '请输入客户姓名', trigger: 'blur' }]"
        >
          <el-input v-model="form.relCstNm" placeholder="请输入客户姓名" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="身份证号:"
          prop="relIdentNo"
          :rules="[
            { required: !!form.relPrsnTp, message: '请输入身份证号', trigger: 'blur' },
            { validator: checkIdCard, trigger: 'change' },
          ]"
        >
          <el-input v-model.trim="form.relIdentNo" placeholder="请输入身份证号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="婚姻状况:"
          prop="relMartSt"
          :rules="[{ required: !!form.relPrsnTp, message: '请选择婚姻状况', trigger: 'change' }]"
        >
          <el-select v-model="form.relMartSt" placeholder="请选择婚姻状况" style="width: 280px">
            <el-option label="再婚" value="Z" />
            <el-option label="丧偶" value="W" />
            <el-option label="未婚" value="S" />
            <el-option label="已婚" value="M" />
            <el-option label="复婚" value="F" />
            <el-option label="离异" value="D" />
            <el-option label="其他/未说明" value="0" />
          </el-select>
        </el-form-item>
      </el-col>
      <!-- { validator: validateTel, trigger: 'change' } -->
      <el-col :span="12">
        <el-form-item
          label="手机号码:"
          prop="relMblNo"
          :rules="[
            { required: !!form.relPrsnTp, message: '请输入手机号码', trigger: 'blur' },
            { validator: (rule, value, callback) => (form.relPrsnTp ? checkTel(rule, value, callback) : callback()) },
          ]"
        >
          <el-input v-model.trim="form.relMblNo" placeholder="请输入手机号码" />
        </el-form-item>
      </el-col>
    </el-row>
    <div class="small-tit">贷款信息</div>
    <el-row style="margin-bottom: 100px">
      <el-col :span="12">
        <el-form-item label="贷款金额:" prop="aplyAmt">
          <el-input v-model.trim="form.aplyAmt" placeholder="请输入贷款金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋交易总价:" prop="prchsdTotPrc">
          <el-input v-model="form.prchsdTotPrc" v-number="2" placeholder="请输入房屋交易总价" class="after-css1">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="合同编号:" prop="contractCode">
          <el-input v-model="form.contractCode" placeholder="请输入合同编号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="贷款期限:" prop="aplyTrm">
          <el-input v-model="form.aplyTrm" v-number="0" placeholder="请输入贷款期限">
            <template #append>月</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="是否公积金组合贷款:" prop="cmbLoanFlg">
          <el-select v-model="form.cmbLoanFlg" placeholder="请选择是否公积金组合贷款" style="width: 280px">
            <el-option label="是" :value="1" />
            <el-option label="否" :value="0" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="受理机构:"
          prop="acptInstCd"
          :rules="[{ required: true, message: '请选择受理机构', trigger: 'change' }]"
        >
          <el-select v-model="form.acptInstCd" placeholder="请选择受理机构" style="width: 280px">
            <el-option v-for="item in enums.acpInsCd" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="丘地号:" prop="moundNo">
          <el-input v-model="form.moundNo" placeholder="请输入丘地号" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋地址:" prop="esttAdr">
          <el-input v-model="form.esttAdr" placeholder="请输入房屋地址" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="建筑面积:" prop="consArea">
          <el-input v-model="form.consArea" v-number="2" placeholder="请输入房屋建筑面积" class="after-css3">
            <template #append>㎡</template>
          </el-input>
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
.form-content {
  flex-wrap: wrap;
  padding-bottom: 20px;
}
// 大标题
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
// 小标题
.small-tit {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  line-height: 22px;
  margin-bottom: 32px;
  padding-left: 64px;
}
.dash-br {
  border-bottom: 1px dashed #dbdee9;
  margin-bottom: 30px;
}
.el-input {
  width: 280px;
  height: 36px;
}
:deep(.el-input--medium .el-input__inner) {
  height: inherit !important;
}
</style>

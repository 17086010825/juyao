<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 10:02:50
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-12 08:41:36
 * @FilePath: \juyao-platform\src\views\rent\subleaseOrder\components\CostOther.vue
 * @Description: 门店分租合同-新增-成本其他
-->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import TitleBar from '@/components/TitleBar/blue.vue'
const props = defineProps({
  state: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['uploadImg'])
const obj = ref(props.state)
const { initEnum, enumMap } = useEnum()

const handleUpload = (e) => {
  emit('uploadImg', e)
}
//v-number=2两位小数
const depChange = (val) => {
  obj.value.form.depositAmount = val
}
const exChange = (val) => {
  obj.value.form.exchangeFeeAmount = val
}
initEnum()
</script>
<template>
  <TitleBar :top-border="false" :bottom-border="false">
    <template #title>
      <div class="titleBar">成交&其他</div>
    </template>
  </TitleBar>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="合同签订日期:" prop="signingDateString" label-width="120px">
        <el-date-picker
          v-model="obj.form.signingDateString"
          placeholder="请选择"
          style="width: 100%"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="付款周期:" prop="leaseAmountType" label-width="120px">
        <el-select v-model="obj.form.leaseAmountType" placeholder="请选择" style="width: 100%">
          <el-option
            v-for="item in enumMap['PayPeriodTypeEnum']"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
      </el-form-item>
    </el-col>
  </el-row>

  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="提前缴租时间:" prop="advanceRentPaymentTime" label-width="120px">
        <el-input v-model="obj.form.advanceRentPaymentTime" type="number" placeholder="请输入">
          <template #append>天</template>
        </el-input>
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="押金金额:" prop="depositAmount" label-width="120px">
        <el-input v-model="obj.form.depositAmount" v-number="2" placeholder="请输入" @change="depChange">
          <template #append>元</template>
        </el-input>
      </el-form-item>
    </el-col>
  </el-row>

  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="兑费金额:" prop="exchangeFeeAmount" label-width="120px">
        <el-input v-model="obj.form.exchangeFeeAmount" v-number="2" placeholder="请输入" @change="exChange">
          <template #append>元</template>
        </el-input>
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="物业承担:" prop="propertyUndertaking" label-width="120px">
        <el-select v-model="obj.form.propertyUndertaking" placeholder="请选择" style="width: 100%">
          <el-option v-for="item in enumMap['BearEnum']" :key="item.code" :value="item.code" :label="item.label" />
        </el-select>
      </el-form-item>
    </el-col>
  </el-row>

  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="采暖承担:" prop="heatingCommitment" label-width="120px">
        <el-select v-model="obj.form.heatingCommitment" placeholder="请选择" style="width: 100%">
          <el-option v-for="item in enumMap['BearEnum']" :key="item.code" :value="item.code" :label="item.label" />
        </el-select>
      </el-form-item>
    </el-col>
  </el-row>
  <el-form-item label="上传合同图片:" prop="imgListForm" label-width="120px">
    <ImageUpload file-type="store_leasing" :img-list="obj.form.imgListForm" @upload="handleUpload" />
  </el-form-item>
  <el-form-item label="备注:" prop="remarks" label-width="120px">
    <el-input v-model="obj.form.remarks" type="textarea" />
  </el-form-item>
</template>

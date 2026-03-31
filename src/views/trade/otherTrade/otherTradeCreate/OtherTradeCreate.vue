<!--
 * @Description: 
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-01 16:07:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-30 09:57:40
-->
<script setup lang="ts">
import {
  dealOthersDetail,
  dealOthersSave,
  dealOthersUpdate,
} from '@/api/trade/other'
import { useJump } from '@/hook'
import useEnum from '@/hook/useEnum'
import { successMessage } from '@/utils/message'
import { useRouter } from 'vue-router'

const id = useRouter().currentRoute.value.query.id
const pageType = !id ? 'new' : 'edit'

const formData = reactive({
  id,
  dealPrice: '',
  businessType: '',
  businessName: '',
  businessDescribe: '',
})
const { enumMap, initEnum } = useEnum()
const formRef = ref()
function onClose() {
  useJump().jumpMenu('otherTrade', {})
}
async function onComplete() {
  formRef.value.validate((flag) => {
    if (flag) {
      const api = pageType === 'new' ? dealOthersSave : dealOthersUpdate
      api(formData).then(() => {
        successMessage('保存交易成功')
        useJump().jumpMenu('otherTrade', {})
      })
    }
  })
}
async function init() {
  initEnum()
  if (pageType === 'edit') {
    const res: any = await dealOthersDetail({ id })
    Object.assign(formData, res.data)
  }
}
init()
</script>
<template>
  <div class="box">
    <header class="mb-10px">创建交易</header>
    <hr />
    <el-form
      label-width="100px"
      :model="formData"
      ref="formRef"
      class="w-600px mt-60px"
    >
      <el-form-item
        label="成交金额:"
        prop="dealPrice"
        :rules="[
          { message: '请填写成交金额', required: true, trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="formData.dealPrice"
          v-number="2"
          placeholder="请填写成交金额"
        >
          <template #append>元</template>
        </el-input>
      </el-form-item>

      <el-form-item
        prop="businessType"
        label="业务类型:"
        :rules="[
          { message: '请选择业务类型', required: true, trigger: 'blur' },
        ]"
      >
        <el-select
          class="w-full"
          v-model="formData.businessType"
          placeholder="请选择业务类型"
        >
          <el-option
            v-for="option in enumMap['deal_other_business']"
            :key="option['code']"
            :label="option['label']"
            :value="option['code']"
          />
        </el-select>
      </el-form-item>

      <el-form-item
        prop="businessDescribe"
        label="业务描述:"
        :rules="[
          { message: '请填写业务描述', required: true, trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="formData.businessDescribe"
          type="textarea"
          placeholder="请详细说明一下收入的原因和理由，至少5个字"
          :maxlengt="500"
          rows="8"
        />
      </el-form-item>
      <footer class="mt-60px flex justify-end">
        <el-button class="w-100px" type="" @click="onClose">取 消</el-button>
        <el-button class="w-100px" type="primary" @click="onComplete"
          >提 交</el-button
        >
      </footer>
    </el-form>
  </div>
</template>

<style scoped lang="scss">
.box {
  background-color: #fff;
  padding: 30px 30px;
}
</style>

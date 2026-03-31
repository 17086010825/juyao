<!--
 * @Description: 客源基本信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-11 07:59:46
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-20 14:54:12
-->
<script setup lang="ts">
import type * as CustomerType from '@/views/customer/source/management/types'
import useRequired from '@/hook/useRequired'
import useRules from '@/hook/useRules'

const formRule = useRules()
const { requiredForm, initRequired } = useRequired()
const props = defineProps({
  form: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 枚举
  enums: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 新增or修改
  type: {
    type: String as PropType<CustomerType.OpenCustomerDialogType>,
    required: true,
  },
})
const formState = ref(null)
const timestamp = ref(Date.now())
const formRef = ref(null)

const handleDeleteTel = (index) => {
  formState.value.guestTelList.splice(index, 1)
}

const handleAddTel = () => {
  formState.value.guestTelList.push({ key: timestamp.value++, guestTel: null, guestRelationType: 1 })
}

const init = async () => {
  formState.value = props.form
  await initRequired('guest_info')
}

const enumMap = computed(() => {
  return props.enums || {}
})
defineExpose({
  ref: formRef,
})

init()
</script>

<template>
  <el-form ref="formRef" status-icon label-width="100px" class="jy-form" :model="formState">
    <TitleBar><template #title>基本信息</template></TitleBar>
    <el-row>
      <el-col v-if="props.type === 'add-customer'" :span="24">
        <el-form-item
          label="需求类型"
          prop="demandType"
          :rules="[
            {
              required: true,
              message: '请选择需求类型',
              trigger: 'change',
            },
          ]"
        >
          <!-- 1:买新房, 2:买二手房, 3:租房, 4:金融 5:装修 -->
          <el-radio-group v-model="formState.demandType">
            <el-radio
              v-for="item in enumMap['NeedTypeEnum']?.filter((v) => v.code !== 5)"
              :key="item.code"
              :label="item.code"
              >{{ item.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="姓名"
          prop="guestName"
          :rules="
            formRule.chineseRule({ required: requiredForm?.guestName, min: 2, max: 50, message: '请输入客户姓名' })
          "
        >
          <el-input v-model="formState.guestName" placeholder="请输入客户姓名" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="性别"
          prop="guestSex"
          :rules="formRule.radioRule({ required: requiredForm?.guestSex, message: '请选择客户性别' })"
        >
          <el-radio-group v-model="formState.guestSex">
            <el-radio :label="2">男</el-radio>
            <el-radio :label="1">女</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col v-for="(item, index) in formState.guestTelList" :key="item.key" :span="12" class="more-floor-box">
        <el-form-item
          :key="item.key"
          label="电话"
          :prop="'guestTelList.' + index + '.guestTel'"
          :rules="formRule.telRule({ required: requiredForm?.guestTelList })"
        >
          <div class="tel-wrap">
            <div class="tel-input">
              <el-select v-model="formState.guestTelList[index].guestRelationType" style="width: 100px">
                <el-option label="本人" :value="1" />
                <el-option label="配偶" :value="2" />
                <el-option label="亲属" :value="3" />
                <el-option label="朋友" :value="4" />
                <el-option label="授权委托人" :value="5" />
              </el-select>
              <el-input
                v-model="formState.guestTelList[index].guestTel"
                placeholder="请输入客户电话"
                style="width: 180px"
              />
            </div>
            <div class="tel-btn-wrap">
              <el-button
                v-if="formState.guestTelList.length > 1 && index > 0"
                type="danger"
                circle
                @click="handleDeleteTel(index)"
              >
                <IconifyIconOffline icon="minus" />
              </el-button>
              <el-button v-if="index === formState.guestTelList.length - 1" type="primary" circle @click="handleAddTel">
                <IconifyIconOffline icon="plus" />
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-form-item
          label="来源"
          prop="guestSource"
          :rules="formRule.selectRule({ required: requiredForm?.guestSource, message: '请选择客户来源' })"
        >
          <el-select v-model="formState.guestSource" placeholder="请选择客户来源" class="jy-el-select">
            <el-option
              v-for="item in enumMap['SourceSubTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="购房资格"
          prop="guestQual"
          :rules="formRule.selectRule({ required: requiredForm?.guestQual, message: '请选择购房资格' })"
        >
          <el-select v-model="formState.guestQual" placeholder="请选择购房资格" class="jy-el-select">
            <el-option
              v-for="item in enumMap['QualifiedEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-form-item
          label="名下房产"
          prop="guestHaveHouse"
          :rules="formRule.selectRule({ required: requiredForm?.guestHaveHouse, message: '请选择名下房产' })"
        >
          <el-select v-model="formState.guestHaveHouse" placeholder="请选择名下房产" class="jy-el-select">
            <el-option
              v-for="item in enumMap['IsNoHaveEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <TitleBar>
      <template #title>其它信息</template>
    </TitleBar>
    <el-row>
      <el-col :span="12">
        <el-form-item
          label="年龄"
          prop="guestAge"
          :rules="formRule.numberRule({ required: requiredForm?.guestAge, message: '请输入年龄', max: 200 })"
        >
          <el-input v-model="formState.guestAge" v-number placeholder="请输入年龄" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="婚姻状况"
          prop="guestMaritalStatus"
          :rules="formRule.selectRule({ required: requiredForm?.guestMaritalStatus, message: '请选择婚姻状况' })"
        >
          <el-select
            v-model="formState.guestMaritalStatus"
            placeholder="请选择婚姻状况"
            filterable
            class="jy-el-select"
          >
            <el-option
              v-for="item in enumMap['marriage_type']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="民族"
          prop="guestNation"
          :rules="formRule.selectRule({ required: requiredForm?.guestNation, message: '请选择民族' })"
        >
          <el-select v-model="formState.guestNation" placeholder="请选择民族" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['nation_type']" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="身份证号"
          prop="guestIdCard"
          :rules="formRule.idCardRule({ required: requiredForm?.guestIdCard })"
        >
          <el-input v-model="formState.guestIdCard" placeholder="请输入身份证号" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item
          label="备注"
          prop="remark"
          :rules="
            formRule.textLenRule({
              required: requiredForm?.remark,
              min: 1,
              max: 1000,
              message: '请输入备注信息',
            })
          "
        >
          <el-input
            v-model="formState.remark"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请输入备注信息"
            style="width: 100%"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped>
.tel-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .tel-input {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }

  .tel-btn-wrap {
    width: 100px;
    padding-left: 10px;
  }
}
</style>

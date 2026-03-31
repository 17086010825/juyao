<script setup lang="ts">
import '@/views/material/styles/index.scss'
import { getHexAuth } from '@/utils/material/utils'
import WorkListSubmitDialog from '@/views/material/components/dialog/WorkListSubmitDialog.vue'
import { useMaterialWorksList } from './hook'
import useMaterialStore from '@/views/material/store'
const { globalData } = useMaterialStore()
const { searchData, getDic, form, rules, ruleForm, paymentMoney, dic, enums, typeName, showCommitDialog } =
  useMaterialWorksList()
searchData()
getDic()
</script>

<!-- 装修 工程清单详情 -->
<template>
  <div class="box bill">
    <div class="header">
      <TitleBar class="blue">
        <template #title>工程清单</template>
        <template #subtitle>({{ globalData.dealCode }})</template>
        <template #status>
          <StatusBar :status="form.typeName" :options="enums.statusOptions">
            {{ form.typeName }}
          </StatusBar>
        </template>
      </TitleBar>
    </div>
    <div class="weight-line" />
    <div class="line" />
    <!--  根据不同状态展示不同页面样式  -->
    <el-form
      v-if="['待填写', '已驳回待处理'].includes(form.typeName)"
      ref="formRef"
      class="form"
      :model="form"
      :rules="rules"
    >
      <el-row>
        <el-col :span="16">
          <el-form-item prop="address" label="工程地址:" label-width="120px">
            <el-input v-model="form.address" placeholder="请输入" disabled class="col_input" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="buildArea" label="建筑面积:" label-width="120px">
            <!--              v-interage="2"-->
            <el-input v-model="form.buildArea" placeholder="请输入" class="col_input" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="houseArea" label="套内面积:" label-width="120px">
            <el-input
              v-model="form.houseArea"
              placeholder="请输入"
              class="col_input"
              :disabled="!getHexAuth((form || {}).buttonType, 2)"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="setmealPrice" label="套餐价格:" label-width="120px">
            <el-input v-model="form.setmealPrice" placeholder="请输入" class="col_input" disabled />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="decorationStyle" label="装修风格:" label-width="120px">
            <el-select
              v-model="form.decorationStyle"
              style="width: 100%"
              :disabled="!getHexAuth((form || {}).buttonType, 2)"
            >
              <el-option
                v-for="item in dic.decorationStyleList || []"
                :key="item.code"
                :value="item.code"
                :label="item.name"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="elevator" label="电梯:" label-width="120px">
            <el-select v-model="form.elevator" style="width: 100%" :disabled="!getHexAuth((form || {}).buttonType, 2)">
              <el-option v-for="item in dic.flagList || []" :key="item.code" :value="item.code" :label="item.name" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="floor" label="楼层:" label-width="120px">
            <el-input v-model="form.floor" placeholder="请输入" class="col_input" disabled />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="shopManagerId" label="签约店长:" label-width="120px">
            <el-input v-model="form.shopManagerName" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="stylist" label="设计师:" label-width="120px">
            <el-input v-model="form.stylistName" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="limitFlashMajordomo" label="限时闪卖总监:" label-width="120px">
            <el-select
              v-model="form.limitFlashMajordomo"
              style="width: 100%"
              :disabled="!getHexAuth((form || {}).buttonType, 2)"
            >
              <el-option
                v-for="item in dic.limitFlashMajordomoList"
                :key="item.userId"
                :value="item.userId"
                :label="item.userName"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-form
      v-else-if="['已驳回', '审核通过', '已通过', '审核中', '待审核'].includes(form.typeName)"
      ref="formRef"
      class="form"
      :model="form"
      :rules="rules"
    >
      <el-row>
        <el-col :span="16">
          <el-form-item prop="" label="工程地址:" label-width="120px">
            {{ form.address }}
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="" label="建筑面积:" label-width="120px">
            {{ form.buildArea }}
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="" label="套内面积:" label-width="120px">
            {{ form.houseArea }}
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="" label="套餐价格:" label-width="120px">
            {{ form.setmealPrice }}
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="" label="装修风格:" label-width="120px">
            {{ ((dic.decorationStyleList || []).find((e) => e.code === form.decorationStyle) || {}).name }}
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="" label="电梯:" label-width="120px">
            {{ ((dic.flagList || []).find((e) => e.code === form.elevator) || {}).name }}
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="" label="楼层:" label-width="120px">
            {{ form.floor }}
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item prop="" label="签约店长:" label-width="120px">
            {{ form.shopManagerName }}
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="" label="设计师:" label-width="120px">
            {{ form.stylistName }}
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item prop="" label="限时闪卖总监:" label-width="120px">
            {{
              ((dic.limitFlashMajordomoList || []).find((e) => e.userId === form.limitFlashMajordomo) || {}).userName
            }}
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="line" />
    <div class="flex">
      <div>制单人 {{ form.stylistName }}</div>
      <div>
        行政经理审核:
        {{ ((dic.administrationList || []).find((v) => v.userId === form.auditUserId) || {}).userName }}
      </div>
    </div>
    <WorkListSubmitDialog
      :visible="showCommitDialog"
      title="提交"
      width="700px"
      @visible="
        (v) => {
          showCommitDialog = v
        }
      "
      @commit="commit(2)"
    >
      <el-form :model="form">
        <el-form-item label="审核人员">
          <el-select v-model="form.auditUserId" style="width: 100%">
            <el-option
              v-for="item in dic.administrationList"
              :key="item.userId"
              :value="item.userId"
              :label="item.userName"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </WorkListSubmitDialog>
  </div>
</template>

<style scoped lang="scss">
.box {
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  padding-top: 20px;
  height: 100%;

  background-color: #fff;

  .form {
    flex-grow: 1;
    padding-right: 20px;
    padding-top: 20px;
  }

  .btns {
    display: flex;
    justify-content: flex-end;
    margin: 40px;
  }
}
</style>

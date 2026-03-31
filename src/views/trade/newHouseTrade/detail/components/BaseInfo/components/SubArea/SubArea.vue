<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:07:18
 * @Description: 联系人左边栏
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'

import callIcon from '@/assets/call.png'
import seeIcon from '@/assets/see.png'

import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import * as api from '@/api/trade/newHouse/detail'
import * as callApi from '@/api/trade/call'
import { PERM } from '@/directives/permission/Perm'

const store = useInfoStore()

const realPhoneNumber = ref(null)
const handlePreviewPhoneNumber = async () => {
  const res = await api.baseInfoPreviewPhoneNumber({ id: store.primaryId })
  realPhoneNumber.value = res.data
}

const realIdCardNumber = ref(null)
const handlePreviewIdCardNumber = async () => {
  if (!realIdCardNumber.value) {
    const res = await api.baseInfoPreviewIdCardNumber({ id: store.primaryId })
    realIdCardNumber.value = res.data
  }
}

const handleCall = async (id) => {
  await callApi.newHouseTradeCall({
    businessId: store.primaryInfo.id,
    telId: id,
    dealCode: store.primaryInfo.dealCode,
  })
}
</script>

<template>
  <div class="sub_area">
    <TitleBarVue>
      <template #title>经纪人信息</template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">创建人：</div>
        <div class="value">{{ store.primaryInfo.makerUserName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">创建部门：</div>
        <div class="value">{{ store.primaryInfo.makerDeptName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">创建日期：</div>
        <div class="value">{{ store.primaryInfo.makerDate }}</div>
      </div>
    </div>
    <TitleBarVue>
      <template #title>客户信息</template>
      <template #right>
        <el-button
          v-auth="[store.primaryInfo.butPcPerm, PERM.see_tel]"
          link
          type="primary"
          @click="handlePreviewPhoneNumber"
          >查看电话</el-button
        >
      </template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">客户姓名：</div>
        <div class="value">{{ store.primaryInfo.guestName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">性别：</div>
        <div class="value">{{ store.primaryInfo.guestSexName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">身份证号：</div>
        <div class="value">
          {{ realIdCardNumber || store.primaryInfo.guestIdCard }}
        </div>
        <img
          v-auth="[store.primaryInfo.butPcPerm, PERM.see_id_card]"
          v-if="!realIdCardNumber"
          :src="seeIcon"
          class="icon"
          @click="handlePreviewIdCardNumber"
        />
      </div>

      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="value">
          {{ realPhoneNumber || store.primaryInfo.guestTel }}
        </div>
        <!-- TODO:缺少id -->
        <img :src="callIcon" class="icon" @click="handleCall('')" />
      </div>

      <div class="jy-flex-row item">
        <div class="key">联系地址：</div>
        <div class="value">{{ store.primaryInfo.guestAddress }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sub_area {
  min-width: 340px;
  width: 340px;
  border-left: 1px solid #dbdee9;

  .block {
    font-size: 14px;
    font-weight: 400;
    padding: 0 15px;

    .item {
      margin-bottom: 10px;

      .key {
        color: #646a73;
        white-space: nowrap;
      }

      .value {
        color: #1f2329;
        margin-bottom: 2px;
      }

      .icon {
        width: 22px;
        height: 22px;
        margin-left: 14px;
        cursor: pointer;
      }

      .link {
        margin-left: 14px;
        cursor: pointer;
      }
    }
  }
}
</style>

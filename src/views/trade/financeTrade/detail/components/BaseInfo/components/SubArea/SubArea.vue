<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:21:51
 * @Description: 联系人左边栏
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import * as api from '@/api/trade/finance/detail/index'
import * as callApi from '@/api/trade/call'
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'
import { PERM } from '@/directives/permission/Perm'

import callIcon from '@/assets/call.png'
import seeIcon from '@/assets/see.png'

const infoStore = useInfoStore()

const handlePreviewPhoneNumber = async () => {
  const res = await api.previewPhoneNumber({ id: infoStore.primaryId })
  infoStore.primaryInfo.relationVOList = res.data
}
const realIdCardNumber = ref(null)
const handlePreviewIdCardNumber = async () => {
  if (!realIdCardNumber.value) {
    const res = await api.previewIdCardNumber({ id: infoStore.primaryId })
    realIdCardNumber.value = res.data
  }
}

const handleCall = async (id) => {
  await callApi.financeTradeCall({
    businessId: infoStore.primaryInfo.id,
    telId: id,
    dealCode: infoStore.primaryInfo.dealCode,
  })
}
</script>

<template>
  <div class="sub_area">
    <TitleBarVue>
      <template #title>信贷专员</template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">姓名：</div>
        <div class="value">{{ infoStore.primaryInfo.loanOfficerName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">部门：</div>
        <div class="value">{{ infoStore.primaryInfo.loanOfficerDeptName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="value">{{ infoStore.primaryInfo.loanOfficerPhone }}</div>
      </div>
    </div>
    <TitleBarVue>
      <template #title>客户信息</template>
      <template #right>
        <el-button
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.see_tel]"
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
        <div class="value">{{ infoStore.primaryInfo.guestName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="jy-flex-col">
          <div
            v-for="item in infoStore.primaryInfo.relationVOList?.slice(0, 1)"
            :key="item.id"
            class="jy-flex-row"
          >
            <div class="value">
              {{ item.guestTel }} {{ item.guestRelationTypeName }}
            </div>
            <img :src="callIcon" class="icon" @click="handleCall(item.id)" />
          </div>
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">身份证号：</div>
        <div class="value">
          {{ realIdCardNumber || infoStore.primaryInfo.guestIdCard }}
        </div>
        <img
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.see_id_card]"
          :src="seeIcon"
          class="icon"
          @click="handlePreviewIdCardNumber"
        />
      </div>
      <div class="jy-flex-row item">
        <div class="key">客户年龄：</div>
        <div class="value">{{ infoStore.primaryInfo.guestAge }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">客户资产：</div>
        <div class="value">
          {{ infoStore.primaryInfo.financeCustomerAssets }}
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">客户负债：</div>
        <div class="value">
          {{ infoStore.primaryInfo.financeCustomerLiabilities }}
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">客户征信：</div>
        <div class="value">
          {{ infoStore.primaryInfo.financeCustomerReputation }}
        </div>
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
    padding-left: 15px;
    .item {
      margin-bottom: 10px;
      .key {
        color: #646a73;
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

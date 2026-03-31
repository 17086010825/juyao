<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:13:39
 * @Description: 联系人左边栏
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'

import * as api from '@/api/trade/limit/detail/index'
import * as callApi from '@/api/trade/call'

import callIcon from '@/assets/call.png'

import { PERM } from '@/directives/permission/Perm'

import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'

const infoStore = useInfoStore()

const handlePreviewPhoneNumber = async () => {
  const res = await api.previewPhoneNumber({ id: infoStore.primaryId })
  infoStore.primaryInfo.ownerPhoneList = res.data.ownerPhoneList
}

const handleChangeVisible = (e) => {
  if (!infoStore.primaryId) {
    return
  }
  api.otherBrokerVisible({
    id: infoStore.primaryId,
    flagOtherSee: e,
  })
  ElMessage.success('改变成功!')
  infoStore.getInfo()
}

const handleCall = async (id) => {
  await callApi.limitTradeCall({
    businessId: infoStore.primaryInfo.id,
    telId: id,
    dealCode: infoStore.primaryInfo.dealCode,
  })
}
</script>

<template>
  <div class="sub_area">
    <TitleBarVue>
      <template #title>甲方联系经纪人</template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">维护人姓名：</div>
        <div class="value">
          {{ infoStore.primaryInfo.dealAccendantUserName }}
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="value">
          {{ infoStore.primaryInfo.dealAccendantUserPhone }}
        </div>
      </div>
      <div
        v-auth="[infoStore.primaryInfo.butPcPerm, PERM.flag_other_see]"
        class="jy-flex-row item"
      >
        <div class="key">其他经纪人可看到当前房源：</div>
        <div class="value">
          <el-switch
            size="small"
            v-model="infoStore.primaryInfo.flagOtherSee"
            :active-value="1"
            :inactive-value="0"
            @change="handleChangeVisible"
          ></el-switch>
        </div>
      </div>
    </div>
    <TitleBarVue>
      <template #title>甲方联系人</template>
      <template #right>
        <el-button
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.see_a_tel]"
          link
          type="primary"
          @click="handlePreviewPhoneNumber"
          >查看电话</el-button
        >
      </template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">业主姓名：</div>
        <div class="value">{{ infoStore.primaryInfo.contactName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="jy-flex-col">
          <div
            v-for="(item, ind) in infoStore.primaryInfo.contacts"
            :key="ind"
            class="jy-flex-row"
          >
            <div class="value">
              {{ item.contactTel }} {{ item.ownerRelationName }}
            </div>
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.hide_a_call]"
              :src="callIcon"
              class="icon"
              @click="handleCall(item.id)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sub_area {
  min-width: 260px;
  // width: 260px;
  border-left: 1px solid #dbdee9;
  .block {
    font-size: 14px;
    font-weight: 400;
    padding-left: 15px;
    padding-right: 6px;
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
        white-space: nowrap;
      }
    }
  }
}
</style>

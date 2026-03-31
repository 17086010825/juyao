<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-13 15:36:41
 * @Description: 联系人左边栏
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import SetBrokerModalVue from '@/views/trade/rent/detail/components/BaseInfo/components/SubArea/components/SetBrokerModal.vue'
import AddConcatModalVue from '@/views/trade/rent/detail/components/BaseInfo/components/SubArea/components/AddConcatModal.vue'

import * as api from '@/api/trade/rent/detail/index'
import * as callApi from '@/api/trade/call'

import callIcon from '@/assets/call.png'
import addIcon from '@/assets/add.png'
import seeIcon from '@/assets/see.png'

import { useInfoStore } from '@/views/trade/rent/detail/store/useInfoStore'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()

const SetBrokerModal = reactive({
  visible: false,
  title: '甲方联系经纪人',
  type: 'A',
  data: {},
})
const AddConcatModal = reactive({
  visible: false,
  title: '新增电话',
  type: '',
})

const handlePreviewAPhoneNumber = async () => {
  const res = await api.previewAPhoneNumber({ id: infoStore.primaryId })
  infoStore.primaryInfo.ownerPhoneList = res.data.ownerPhoneList
}

const handlePreviewBPhoneNumber = async () => {
  const res = await api.previewBPhoneNumber({ id: infoStore.primaryId })
  infoStore.primaryInfo.guestPhoneList = res.data.guestPhoneList
}

const partyARealIdCardNumber = ref(null)
const handlePreviewAIdCardNumber = async () => {
  if (!partyARealIdCardNumber.value) {
    const res = await api.previewAIdCardNumber({ id: infoStore.primaryId })
    partyARealIdCardNumber.value = res.data
  }
}

const partyBRealIdCardNumber = ref(null)
const handlePreviewBIdCardNumber = async () => {
  if (!partyBRealIdCardNumber.value) {
    const res = await api.previewBIdCardNumber({ id: infoStore.primaryId })
    partyBRealIdCardNumber.value = res.data
  }
}

const handleCall = async (id) => {
  await callApi.rentTradeCall({
    businessId: infoStore.primaryInfo.id,
    telId: id,
    dealCode: infoStore.primaryInfo.dealCode,
  })
}
</script>

<template>
  <div class="sub_area">
    <TitleBarVue>
      <template #title>公司相关联系人</template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">甲方联系经纪人：</div>
        <div class="value">
          {{ infoStore.primaryInfo.houseUserName }}
          {{ infoStore.primaryInfo.houseUserPhone }}
        </div>
        <el-link
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.edit_a_contacts]"
          type="primary"
          class="link"
          @click="
            () => {
              SetBrokerModal.title = '甲方联系经纪人'
              SetBrokerModal.type = 'A'
              SetBrokerModal.visible = true
            }
          "
          >编辑</el-link
        >
      </div>
      <div class="jy-flex-row item">
        <div class="key">乙方联系经纪人：</div>
        <div class="value">
          {{ infoStore.primaryInfo.guestUserName }}
          {{ infoStore.primaryInfo.guestUserPhone }}
        </div>
        <el-link
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.edit_b_contacts]"
          type="primary"
          class="link"
          @click="
            () => {
              SetBrokerModal.title = '乙方联系经纪人'
              SetBrokerModal.type = 'B'
              SetBrokerModal.visible = true
            }
          "
          >编辑</el-link
        >
      </div>
      <div class="jy-flex-row item">
        <div class="key">产权办理人：</div>
        <div class="value">
          {{ infoStore.primaryInfo.propertyRightUserName }}
          {{ infoStore.primaryInfo.propertyRightUserPhone }}
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">贷款办理人：</div>
        <div class="value">
          {{ infoStore.primaryInfo.loansUserName }}
          {{ infoStore.primaryInfo.propertyRightUserPhone }}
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
          @click="handlePreviewAPhoneNumber"
          >查看电话</el-button
        >
      </template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">业主姓名：</div>
        <div class="value">{{ infoStore.primaryInfo.ownerName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="jy-flex-col">
          <div
            v-for="(item, ind) in infoStore.primaryInfo.ownerPhoneList"
            :key="ind"
            class="jy-flex-row"
          >
            <div class="value">
              {{ item.tel }} {{ item.personnelRelationName }}
            </div>
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.hide_a_call]"
              :src="callIcon"
              class="icon"
              @click="handleCall(item.id)"
            />
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_a_tel]"
              v-if="ind + 1 === infoStore.primaryInfo.ownerPhoneList.length"
              :src="addIcon"
              class="icon"
              @click="
                () => {
                  AddConcatModal.visible = true
                  AddConcatModal.type = 'A'
                }
              "
            />
          </div>
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">身份证号：</div>
        <div class="value">
          {{ partyARealIdCardNumber || infoStore.primaryInfo.ownerIdCard }}
        </div>
        <img
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.see_a_card]"
          :src="seeIcon"
          class="icon"
          @click="handlePreviewAIdCardNumber"
        />
      </div>
      <div class="jy-flex-row item">
        <div class="key">代理人姓名：</div>
        <div class="value">{{ infoStore.primaryInfo.ownerAgentName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">代理人电话：</div>
        <div class="jy-flex-col">
          <div
            v-for="(item, ind) in infoStore.primaryInfo.ownerAgentPhoneList"
            :key="ind"
            class="jy-flex-row"
          >
            <div class="value">
              {{ item.tel }} {{ item.personnelRelationName }}
            </div>
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.hide_a_call]"
              :src="callIcon"
              class="icon"
              @click="handleCall(item.id)"
            />
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_a_tel]"
              v-if="
                ind + 1 === infoStore.primaryInfo.ownerAgentPhoneList.length
              "
              :src="addIcon"
              class="icon"
              @click="
                () => {
                  AddConcatModal.visible = true
                  AddConcatModal.type = 'AAgent'
                }
              "
            />
          </div>
        </div>
      </div>
    </div>
    <TitleBarVue>
      <template #title>乙方联系人</template>
      <template #right>
        <el-button
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.see_b_tel]"
          link
          type="primary"
          @click="handlePreviewBPhoneNumber"
          >查看电话</el-button
        >
      </template>
    </TitleBarVue>
    <div class="block">
      <div class="jy-flex-row item">
        <div class="key">业主姓名：</div>
        <div class="value">{{ infoStore.primaryInfo.guestName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">联系电话：</div>
        <div class="jy-flex-col">
          <div
            v-for="(item, ind) in infoStore.primaryInfo.guestPhoneList"
            :key="item.id"
            class="jy-flex-row"
          >
            <div class="value">
              {{ item.tel }} {{ item.personnelRelationName }}
            </div>
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.hide_b_call]"
              :src="callIcon"
              class="icon"
              @click="handleCall(item.id)"
            />
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_b_tel]"
              v-if="ind + 1 === infoStore.primaryInfo.guestPhoneList.length"
              :src="addIcon"
              class="icon"
              @click="
                () => {
                  AddConcatModal.visible = true
                  AddConcatModal.type = 'B'
                }
              "
            />
          </div>
        </div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">身份证号：</div>
        <div class="value">
          {{ partyBRealIdCardNumber || infoStore.primaryInfo.guestIdCard }}
        </div>
        <img
          v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_b_tel]"
          :src="seeIcon"
          class="icon"
          @click="handlePreviewBIdCardNumber"
        />
      </div>
      <div class="jy-flex-row item">
        <div class="key">代理人姓名：</div>
        <div class="value">{{ infoStore.primaryInfo.guestAgentName }}</div>
      </div>
      <div class="jy-flex-row item">
        <div class="key">代理人电话：</div>
        <div class="jy-flex-col">
          <div
            v-for="(item, ind) in infoStore.primaryInfo.guestAgentPhoneList"
            :key="item.id"
            class="jy-flex-row"
          >
            <div class="value">
              {{ item.tel }} {{ item.personnelRelationName }}
            </div>
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.hide_b_call]"
              :src="callIcon"
              class="icon"
              @click="handleCall(item.id)"
            />
            <img
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_b_tel]"
              v-if="
                ind + 1 === infoStore.primaryInfo.guestAgentPhoneList.length
              "
              :src="addIcon"
              class="icon"
              @click="
                () => {
                  AddConcatModal.visible = true
                  AddConcatModal.type = 'BAgent'
                }
              "
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <SetBrokerModalVue
    :visible="SetBrokerModal.visible"
    :title="SetBrokerModal.title"
    :type="SetBrokerModal.type"
    @close="SetBrokerModal.visible = false"
    @refresh="infoStore.getInfo()"
  />

  <AddConcatModalVue
    :visible="AddConcatModal.visible"
    :title="AddConcatModal.title"
    :type="AddConcatModal.type"
    @close="AddConcatModal.visible = false"
    @refresh="infoStore.getInfo()"
  />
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

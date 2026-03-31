<!--
 * @Description:客源基本信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 14:59:58
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 10:36:35
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/customer'
import useDialog from '@/hook/useDialog'
import QueryTelDialog from '@/views/customer/source/management/dialog/QueryTelDialog.vue'
import CustomerDialog from '@/views/customer/source/management/dialog/CustomerDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

const { detailState } = useDetailStore()
const emits = defineEmits(['submit'])
const props = defineProps({
  // 是否可操作按钮（合作客跳转来的不允许操作）
  isButtonEnable: {
    type: Boolean,
    default: true,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求类型  1:买新房 2:买二手 3:租房 4:金融 5:装修
  demandType: {
    type: Number as PropType<1 | 2 | 3 | 4 | 5>,
    required: true,
  },
})
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const idCard = ref(null)

const handleQueryIdCard = async () => {
  const res: any = await api.getCustomerIdCard(props.guestId)
  idCard.value = res.data || null
}

const basicData = computed(() => {
  return detailState?.guestInfo || {}
})

// 本人客源电话号
const guestTel = computed(() => {
  const guestInfo = detailState?.guestInfo || {}
  const selfTel = guestInfo.guestTel || []
  return selfTel.length > 0 ? selfTel[0].guestTel : '-'
})

// 按钮权限
const butPerm = computed(() => {
  return detailState.guestInfo?.butPcPerm || []
})
</script>

<template>
  <div class="new-house-customer-card">
    <TitleBar>
      <template #title>客源信息</template>
      <template #right>
        <!-- 合作客跳转来的不允许操作按钮 -->
        <el-button
          v-if="props.isButtonEnable"
          v-auth="[butPerm, PERM.edit]"
          type="primary"
          link
          @click="openDialog('customerDialog')"
          >编辑</el-button
        >
      </template>
    </TitleBar>
    <div class="content">
      <div class="content-card card-bottom">
        <TextItem label="客户姓名">{{ basicData.guestName || '-' }}</TextItem>
        <TextItem label="性别">{{ basicData.guestSexName || '-' }}</TextItem>
        <TextItem label="联系电话">
          <div class="jy-align-center flex-gap">
            <span>{{ guestTel || '-' }}</span>
            <el-button
              v-if="props.isButtonEnable"
              v-auth="[butPerm, PERM.see_tel]"
              type="primary"
              link
              @click="openDialog('queryTelDialog')"
              >查看</el-button
            >
          </div>
        </TextItem>
        <TextItem label="客户编码">{{ basicData.guestCode || '-' }}</TextItem>
        <TextItem label="客户来源">{{ basicData.guestSourceName || '-' }}</TextItem>
        <TextItem label="购房资格">{{ basicData.guestQualName || '-' }}</TextItem>
        <TextItem label="名下房产">{{ basicData.guestHaveHouseName || '-' }}</TextItem>
      </div>
      <div class="content-card padding-top10">
        <TextItem label="年龄">{{ basicData.guestAge || '-' }}岁</TextItem>
        <TextItem label="婚姻情况">{{ basicData.guestMaritalStatusName || '-' }}</TextItem>
        <TextItem label="民族">{{ basicData.guestNationName || '-' }}</TextItem>
        <TextItem label="身份证号">
          <div class="jy-align-center flex-gap">
            <span>{{ idCard || basicData.guestIdCard || '-' }}</span>
            <el-button
              v-if="props.isButtonEnable"
              v-auth="[butPerm, PERM.see_id_card]"
              type="primary"
              link
              @click="handleQueryIdCard"
              >查看</el-button
            >
          </div>
        </TextItem>
        <TextItem label="备注">
          <div class="remark-wrap">
            {{ basicData.remark }}
          </div>
        </TextItem>
      </div>
    </div>

    <!-- 查看电话 -->
    <QueryTelDialog
      v-if="dialog['queryTelDialog']"
      :guest-id="props.guestId"
      @close="closeDialog('queryTelDialog')"
      @submit="handleDialogSubmit('queryTelDialog', emits)"
    />

    <!-- 客源信息 -->
    <CustomerDialog
      v-if="dialog['customerDialog']"
      type="edit-customer"
      :guest-id="props.guestId"
      :demand-type="props.demandType"
      @close="closeDialog('customerDialog')"
      @submit="handleDialogSubmit('customerDialog', emits)"
    />
  </div>
</template>

<style lang="scss" scoped>
.new-house-customer-card {
  .content {
    .content-card {
      padding: 0 20px;
    }

    .card-bottom {
      border-bottom: 1px solid #dbdee9;
    }

    .remark-wrap {
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      width: 100%;
      height: 44px;
      overflow: hidden;
    }
  }

  .flex-gap {
    gap: 10px;
  }

  .padding-top10 {
    padding-top: 10px !important;
  }

  :deep(.text-item .label) {
    min-width: inherit;
  }
}
</style>

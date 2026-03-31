<!--
 * @Description: 推荐房源-买二手
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-29 15:04:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 15:08:26
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useSecondMatch from '@/views/customer/source/management/hook/useSecondMatch'
import WriteSecondBookedDialog from '@/views/customer/source/management/dialog/WriteSecondBookedDialog.vue'
import WriteSecondTakeDialog from '@/views/customer/source/management/dialog/WriteSecondTakeDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import useDialog from '@/hook/useDialog'
import useJump from '@/hook/useJump'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
})
const { detailState } = useDetailStore()
const { jumpQuery, jumpMenu } = useJump()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const { matchState, getList } = useSecondMatch()

// 客源信息
const guestInfo = computed(() => {
  return detailState.guestInfo || {}
})

// 客源电话
const guestTel = computed(() => {
  const guestTels = (detailState.guestInfo || {}).guestTel || []
  return guestTels[0]?.guestTel || '-'
})

// 查询推荐房源：按照售价区间（总价、租价）、用途、户室、区域、面积
const initSearch = () => {
  const activeDetail = detailState.activeDetail || {}
  // 总价
  matchState.search.priceSellSectionVO = {
    min: `${activeDetail.priceMin}` ? '0' : `${activeDetail.priceMin}`,
    max: `${activeDetail.priceMax}` ? null : `${activeDetail.priceMax}`
  }
  // 面积
  matchState.search.buildAreaSectionVO = {
    min: !`${activeDetail.areaMin}` ? '0' : `${activeDetail.areaMin}`,
    max: !`${activeDetail.areaMax}` ? null : `${activeDetail.areaMax}`
  }
  // 用途
  matchState.search.purpose = activeDetail.purpose
   // 户室
  matchState.search.numBedroomTypes = activeDetail.roomCodes || []
  // 区域-行政区
  matchState.search.regionCodes = activeDetail.regionCodes
  // 区域-商圈
  matchState.search.areaCodes = activeDetail.areaCodes
  // 区域-小区
  matchState.search.villageCodes = activeDetail.villageCodes
}

const init = () => {
  initSearch()
  getList()
}

init()

const tableList = computed(() => {
  return matchState.tableData.slice(0, 6)
})

// 按钮权限
const butPerm = computed(() => {
  return detailState.activeDetail?.butPcPerm || []
})
</script>

<template>
  <div class="recommend-container">
    <TitleBar>
      <template #title>推荐房源</template>
      <template #right><el-button v-auth="[butPerm, PERM.link_house_all]" type="primary" link
          @click="jumpQuery('secondMatch', { guestId: props.guestId, demandId: props.demandId })">查看全部</el-button></template>
    </TitleBar>
    <el-row class="content-list">
      <el-col v-for="item in tableList" :key="item.id" :sm="12" :md="12" :lg="12" :xl="8" class="list-card">
        <el-image style="width: 140px; height: 105px"
          src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg" fit="contain" />
        <div class="card-info">
          <div class="title-wrap">
            <span class="title">{{ item.nameVillage }}</span>
            <span class="sub-title">{{ item.housingScore || '' }}</span>
          </div>
          <div class="des">
            <span class="des-info">{{ item.toku || '-' }}</span>
            <span class="des-info">{{ item.buildArea || '' }}㎡</span>
          </div>
          <div class="des">{{ item.area || '' }}</div>
          <div class="num-wrap">
            <span class="total">{{ item.priceSell || '-' }}万</span>
            <span class="interval">{{ item.priceAverage || '' }}元/㎡</span>
          </div>
          <div class="operator-wrap">
            <el-button v-auth="[item?.butPcPerm, PERM.look_house]" type="primary" size="small" plain
              @click="openDialog('writeSecondBookedDialog', item)">约 看</el-button>
            <el-button v-auth="[item?.butPcPerm, PERM.take_look_house]" type="primary" size="small" plain
              @click="openDialog('writeSecondTakeDialog', item)">带 看</el-button>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 录约看 -->
    <WriteSecondBookedDialog v-if="dialog['writeSecondBookedDialog']" :guest-id="guestId"
      :guest-name="guestInfo.guestName" :house-id="dialog.row.id" :guest-tel="guestTel" :demand-id="demandId"
      @close="closeDialog('writeSecondBookedDialog')" @submit="handleDialogSubmit('writeSecondBookedDialog', emits)" />

    <!-- 录带看 -->
    <WriteSecondTakeDialog v-if="dialog['writeSecondTakeDialog']" :guest-id="guestId" :demand-id="demandId"
      :house-id="dialog.row.id" :guest-tel="guestTel" :guest-name="guestInfo.guestName"
      @close="closeDialog('writeSecondTakeDialog')" @submit="handleDialogSubmit('writeSecondTakeDialog', emits)" />
  </div>
</template>

<style lang="scss" scoped>
.recommend-container {
  .content-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    padding: 0px 20px 10px;
    height: 260px;

    .list-card {
      display: flex;
      gap: 14px;
      width: 25%;
      min-width: 380px;
      padding-bottom: 15px;

      .card-info {
        .title-wrap {
          display: flex;

          .title {
            font-size: 16px;
            font-weight: 600;
            color: #252525;
          }

          .sub-title {
            padding-left: 10px;
            font-size: 14px;
            color: #f44336;
            font-weight: bold;
          }
        }

        .des {
          color: #b6babf;

          .des-info {
            padding-right: 10px;
          }
        }

        .num-wrap {
          .total {
            color: #fc3d4b;
            font-weight: bold;
          }

          .interval {
            padding-left: 10px;
          }
        }

        .operator-wrap {
          display: flex;
          // gap: 10px;
        }
      }
    }
  }
}
</style>

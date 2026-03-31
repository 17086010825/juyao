<!--
 * @Description: 推荐房源-租房
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 14:07:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 15:02:25
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useRentMatch from '@/views/customer/source/management/hook/useRentMatch'
import WriteRentBookedDialog from '@/views/customer/source/management/dialog/WriteRentBookedDialog.vue'
import WriteRentTakeDialog from '@/views/customer/source/management/dialog/WriteRentTakeDialog.vue'
import useDialog from '@/hook/useDialog'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import useJump from '@/hook/useJump'

const { detailState } = useDetailStore()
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
const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const { matchState, getList } = useRentMatch()

// 录约看成功回调
const handleSubmitWriteBooked = () => {
  closeDialog('writeRentBookedDialog')
  getList()
}

// 录带看成功回调
const handleSubmitWriteTake = () => {
  closeDialog('writeRentTakeDialog')
  getList()
}

const tableList = computed(() => {
  return matchState.tableData.slice(0, 6)
})

// 按钮权限
const butPerm = computed(() => {
  return detailState.activeDetail?.butPcPerm || []
})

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

  // 租金区间
  matchState.search.monthRentSectionVO = {
    min: !`${activeDetail.priceMin}` ? '0' : `${activeDetail.priceMin}`,
    max: !`${activeDetail.priceMax}` ? null : `${activeDetail.priceMax}`,
  }
  // 面积
  matchState.search.buildAreaSectionVO = {
    min: !`${activeDetail.areaMin}` ? '0' : `${activeDetail.areaMin}`,
    max: !`${activeDetail.areaMax}` ? null : `${activeDetail.areaMax}`,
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
</script>

<template>
  <div class="recommend-container">
    <TitleBar>
      <template #title>推荐房源</template>
      <template #right
        ><el-button
          v-auth="[butPerm, PERM.link_house_all]"
          type="primary"
          link
          @click="jumpQuery('rentMatch', { guestId: props.guestId, demandId: props.demandId })"
          >查看全部</el-button
        ></template
      >
    </TitleBar>
    <el-row class="content-list">
      <el-col v-for="item in tableList" :key="item.id" :sm="12" :md="12" :lg="12" :xl="8" class="list-card">
        <el-image
          style="width: 140px; height: 105px"
          src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg"
          fit="contain"
        />
        <div class="card-info">
          <div class="title-wrap">
            <span class="title">{{ item.nameVillage }}</span>
          </div>
          <div class="des">
            <span class="des-info">{{ item.toku || '-' }}</span>
            <span class="des-info">{{ item.buildArea || '' }}㎡</span>
          </div>
          <div class="des">{{ item.area || '' }}</div>
          <div class="num-wrap">
            <span class="interval">{{ item.monthRent || '' }} 元/月</span>
          </div>
          <div class="operator-wrap">
            <el-button
              v-auth="[item?.butPcPerm, PERM.look_house]"
              type="primary"
              size="small"
              plain
              @click="openDialog('writeRentBookedDialog', item)"
              >约 看</el-button
            >
            <el-button
              v-auth="[item?.butPcPerm, PERM.take_look_house]"
              type="primary"
              size="small"
              plain
              @click="openDialog('writeRentTakeDialog', item)"
              >带 看</el-button
            >
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 录约看 -->
    <WriteRentBookedDialog
      v-if="dialog['writeRentBookedDialog']"
      :guest-id="dialog.row?.guestId"
      :house-id="dialog.row?.id"
      :guest-name="guestInfo.guestName"
      :guest-tel="guestTel"
      :demand-id="props.demandId"
      @close="closeDialog('writeRentBookedDialog')"
      @submit="handleSubmitWriteBooked"
    />

    <!-- 录带看 -->
    <WriteRentTakeDialog
      v-if="dialog['writeRentTakeDialog']"
      :guest-id="dialog.row?.guestId"
      :house-id="dialog.row?.id"
      :demand-id="props.demandId"
      :guest-tel="guestTel"
      :guest-name="guestInfo.guestName"
      @close="closeDialog('writeRentTakeDialog')"
      @submit="handleSubmitWriteTake"
    />
  </div>
</template>

<style lang="scss" scoped>
.recommend-container {
  .content-list {
    display: flex;
    flex-wrap: wrap;
    // align-items: center;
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
          .interval {
            color: #fc3d4b;
            font-weight: bold;
          }

          .unit {
            padding-left: 2px;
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

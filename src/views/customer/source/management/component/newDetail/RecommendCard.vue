<!--
 * @Description: 客源详情-推荐房源
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-22 08:47:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 09:53:17
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import ReportDialog from '@/views/customer/source/management/dialog/ReportDialog.vue'
import useNewMatch from '@/views/customer/source/management/hook/newDetail/useNewMatch'
import useDialog from '@/hook/useDialog'
import useJump from '@/hook/useJump'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

// TODO:问ui要缺省图
const defaultCover = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const { jumpQuery } = useJump()
const { matchState, getList } = useNewMatch()
const { detailState } = useDetailStore()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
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

const init = () => {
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
      <template #right>
        <el-button v-auth="[butPerm, PERM.link_house_all]" type="primary" link
          @click="jumpQuery('newMatch', { guestId, demandId })">查看全部</el-button>
      </template>
    </TitleBar>
    <el-row class="content-list">
      <el-col v-for="item in tableList" :key="item.id" :sm="12" :md="12" :lg="12" :xl="8" class="list-card">
        <el-image style="width: 140px; height: 105px" :src="item.houseCover || defaultCover" />
        <div class="card-info">
          <div class="title">{{ item.villageName }}</div>
          <div class="des">
            <span class="des-info">居室: {{ item.room || '-' }}室</span>
            <span class="des-info">建面: {{ item.areaMin || '' }}~{{ item.areaMax || '' }}㎡</span>
          </div>
          <div class="des">{{ item.areaRegionName || '' }}</div>
          <div class="num">{{ item.priceMin || '' }}-{{ item.priceMax || '' }}元/㎡</div>
          <div>
            <el-button v-auth="[item?.butPcPerm, PERM.task]" type="primary" size="small" plain
              @click="openDialog('reportDialog', item)">报 备</el-button>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 新房报备 -->
    <ReportDialog v-if="dialog[`reportDialog`]" type="new-match-add" :guest-id="guestId" :demand-id="demandId"
      :house-id="dialog.row.id" @close="closeDialog('reportDialog')"
      @submit="handleDialogSubmit('reportDialog', emits)" />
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
    height: 270px;

    .list-card {
      display: flex;
      gap: 14px;
      width: 25%;
      min-width: 380px;
      padding-bottom: 15px;

      .card-info {
        .title {
          font-size: 16px;
          font-weight: 600;
          color: #252525;
        }

        .des {
          font-size: 14px;
          color: #b6babf;

          .des-info {
            padding-right: 10px;
          }
        }

        .num {
          font-size: 15px;
          color: #fc3d4b;
          font-weight: bold;
        }
      }
    }
  }
}
</style>

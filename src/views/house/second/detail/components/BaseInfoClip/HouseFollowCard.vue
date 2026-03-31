<!--
 * @Description: 基本信息跟进
 * @Date: 2023-01-13 10:43:08
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-03 14:57:11
 * @FilePath: \juyao-business\src\views\house\second\detail\components\BaseInfoClip\HouseFollowCard.vue
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/index.vue'

const props = defineProps({
  followList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['goFollowTab'])

const goFollowTab = () => {
  emit('goFollowTab')
}
</script>
<template>
  <div>
    <TitleBar>
      <template #title>跟进</template>
      <template #right>
        <el-button link type="primary" @click="goFollowTab">更多</el-button>
      </template>
    </TitleBar>
    <div>
      <div v-if="followList.length !== 0" class="follow-list">
        <div v-for="item in followList" :key="item.id" class="item">
          <!-- item.customerFollowModeName -->
          <div class="tag">{{ item.followTime || '' }}</div>
          <div class="infor">
            <div class="user">
              <div class="name">{{ item.followUserName }}</div>
              <div class="dept">({{ item.followDeptName }})</div>
            </div>
            <div class="content">
              <div class="text">{{ item.followResult }}</div>
              <!-- <div class="time">{{ item.moment | timeFilter }}</div> -->
            </div>
          </div>
        </div>
      </div>
      <div v-else class="no-data-text">暂无数据</div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.no-data-text {
  font-size: 14px;
  text-align: center;
  color: #989ea6;
  line-height: 22px;
  margin-bottom: 48px;
}
.follow-list {
  // width: 654px;
  .item {
    position: relative;
    display: flex;
    min-height: 84px;
    .tag {
      // width: 72px;
      min-width: 166px;
      padding: 0 18px;
      font-size: 14px;
      text-align: center;
      height: 22px;
      line-height: 22px;
      color: #3370ff;
      background: rgba(51, 112, 255, 0.08);
      border-radius: 10px;
      margin-right: 12px;
    }
    .infor {
      position: relative;
      flex: 1;
      padding-left: 16px;
      border-left: 2px solid #d2e0ff;
      &::after {
        position: absolute;
        top: 7px;
        left: -5px;
        z-index: 2;
        content: '';
        width: 8px;
        height: 8px;
        background: #ffffff;
        border: 2px solid #3370ff;
        border-radius: 50%;
      }
      .user {
        display: flex;
        justify-content: flex-start;
        align-items: baseline;
        margin-bottom: 8px;
        .name {
          font-size: 14px;
          line-height: 22px;
          margin-right: 8px;
          font-family: PingFangSC-Semibold, PingFang SC;
          font-weight: 600;
          color: #3370ff;
        }
        .dept {
          font-size: 12px;
          line-height: 20px;
          color: #c3ccd9;
        }
      }
      .content {
        display: flex;
        margin-bottom: 32px;
        .text {
          width: 394px;
          font-size: 14px;
          color: #989ea6;
          line-height: 22px;
        }
        .time {
          flex: 1;
          color: #c3ccd9;
          line-height: 22px;
          margin-left: 12px;
          text-align: right;
        }
      }
    }
    &:first-child {
      .infor::before {
        content: '';
        position: absolute;
        top: 0;
        left: -2px;
        width: 2px;
        height: 7px;
        background: #ffffff;
      }
    }
    &:nth-child(3) {
      .infor {
        border-left: 2px solid;
        border-image: linear-gradient(#d2e0ff, #ffffff) 1;
        .content {
          margin-bottom: 16px;
        }
      }
    }
    &:last-child {
      .infor {
        border-left: 2px solid;
        border-image: linear-gradient(#d2e0ff, #ffffff) 1;
        .content {
          margin-bottom: 16px;
        }
      }
    }
  }
}
</style>

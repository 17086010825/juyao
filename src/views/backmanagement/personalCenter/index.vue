<!--
 * @Description: 个人中心
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 20:38:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 15:08:21
-->
<script setup lang="ts">
import TabBase from '@/views/backmanagement/personalCenter/components/TabBase.vue'
import TabScore from '@/views/backmanagement/personalCenter/components/TabScore.vue'
import TabCoin from '@/views/backmanagement/personalCenter/components/TabCoin.vue'

const activeTab = ref('TabBase')
const tabList = [
  {
    label: '基本信息',
    name: 'TabBase',
    component: TabBase,
  },
  {
    label: '经纪人分',
    name: 'TabScore',
    component: TabScore,
  },
  {
    label: '商机币',
    name: 'TabCoin',
    component: TabCoin,
  },
]

const handleTip = () => {
  alert('暂未开放!')
}
</script>

<template>
  <div class="personal-container">
    <el-card class="header-card">
      <div class="base-info">
        <img
          src="http://139.215.226.91/3911/userPhoto/2021/11/17/4260971067680412_xh.jpg"
          class="user-photo"
        />
        <div class="user-info">
          <div class="user-info-line">
            <span class="user-info-name">麦芽薯条</span>
            <span class="user-info-job">系统研发-开发工程师</span>
          </div>
          <div class="user-info-line">
            <span>电话: 15711280991</span>
            <span>工龄: 3年+</span>
          </div>
        </div>
      </div>
      <div class="card-item">
        <span class="card-item-score blue">666</span>
        <span class="card-item-title">经纪人分</span>
      </div>
      <div class="card-item">
        <div class="card-item-score orange">140</div>
        <div class="card-item-title">
          <span>商机币</span>
          <el-button type="primary" link size="small" @click="handleTip"
            >去充值</el-button
          >
        </div>
      </div>
      <div class="card-item">
        <span class="card-item-score green">6</span>
        <span class="card-item-title">实时商机</span>
      </div>
      <div class="card-item">
        <span class="card-item-score pink">3</span>
        <span class="card-item-title">商机包</span>
      </div>
    </el-card>

    <el-tabs v-model="activeTab" type="border-card" class="tab-content">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.name"
        :label="item.label"
        :name="item.name"
      >
        <component v-if="activeTab === item.name" :is="item.component" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style lang="scss" scoped>
.personal-container {
  :deep(.header-card) {
    margin-bottom: 16px;
    .el-card__body {
      width: 100%;
      display: grid;
      grid-template-columns: 3fr 1fr 1fr 1fr 1fr;

      .base-info {
        align-items: center;
        gap: 20px;
        .user-photo {
          width: 80px;
          height: 80px;
          border-radius: 40px;
          box-shadow: 0px 0px 6px 0px rgb(0 0 0 / 50%);
        }
        display: flex;
        .user-info {
          .user-info-line {
            padding-bottom: 4px;
            display: flex;
            justify-content: space-between;
            align-items: baseline;
          }
          font-size: 15px;
          .user-info-name {
            font-size: 20px;
            font-weight: bold;
            padding-right: 10px;
          }
          .user-info-job {
            font-weight: bold;
          }
        }
      }
      .card-item {
        border-left: 1px solid #dbdee9;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        align-items: center;
        .blue {
          color: #3370ff;
        }
        .orange {
          color: #f39700;
        }
        .green {
          color: #1aa259;
        }
        .pink {
          color: #ff3867;
        }
        .card-item-score {
          font-weight: bold;
          font-size: 20px;
        }
        .card-item-title {
          display: flex;
          align-items: baseline;
          gap: 10px;
          font-size: 15px;
          .el-button--primary.is-link {
            font-size: 15px;
          }
        }
      }
    }
  }
  .tab-content {
    height: calc(100vh - 260px);
  }
}
</style>

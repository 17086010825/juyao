<!--
 * @Author: bowen
 * @Date: 2023-04-23 18:49:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 10:56:16
 * @Description: 荣誉殿堂页面
-->
<script setup lang="ts">
import HallOfHonourPageDetailModal from '@/views/home/components/HallOfHonourPageDetailModal.vue'
import * as api from '@/api/home'
import No1 from '@/assets/No1.png'
import No2 from '@/assets/No2.png'
import No3 from '@/assets/No3.png'

import { useModalStore } from '@/views/home/store/useModalStore'

const modalStore = useModalStore()
const diyList = ref([])

const handleSetHome = async ({ id, isHome }) => {
  await api.hallOfHonourSetSetting({
    id,
    flag: isHome ? 0 : 1,
  })
}

onMounted(async () => {
  api.hallOfHonourList().then((res: any) => {
    diyList.value = res.data
  })
})
</script>

<template>
  <div>
    <el-row :gutter="24">
      <el-col :span="8" class="list">
        <div class="bg broker_bg">
          <div class="content">
            <div class="jy-align-center jy-justify-between">
              <div class="jy-align-center">
                <div class="month">3月</div>
                <div class="title">经纪人业绩排行</div>
              </div>
              <div class="jy-align-center">
                <div class="checked_icon"></div>
                <div class="home">首页</div>
              </div>
            </div>
            <div class="date">2023.04.01 10:00:00更新</div>
            <div class="header_rank jy-align-start jy-justify-evenly">
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No3" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No1" />
                <div class="header_rank_No1_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_No1_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No2" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
            </div>
            <div style="background: #fff">
              <div
                v-for="item in 7"
                class="list_item jy-justify-between jy-align-center"
              >
                <div class="jy-align-center">
                  <div class="rank">{{ item + 3 }}</div>
                  <div class="name">张三三</div>
                  <div class="dept">宽城区-吉盛B店</div>
                </div>
                <div class="amount">40.5万</div>
              </div>
              <div class="preview_more jy-justify-end jy-align-center">
                <el-link
                  type="primary"
                  @click="modalStore.openModal('hallOfHonourDetail')"
                >
                  查看更多
                  <div class="arrow_right"></div>
                </el-link>
              </div>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="8" class="list">
        <div class="bg shop_bg">
          <div class="content">
            <div class="jy-align-center jy-justify-between">
              <div class="jy-align-center">
                <div class="month">3月</div>
                <div class="title">经纪人业绩排行</div>
              </div>
              <div class="jy-align-center">
                <div class="checked_icon"></div>
                <div class="home">首页</div>
              </div>
            </div>
            <div class="date">2023.04.01 10:00:00更新</div>
            <div class="header_rank jy-align-start jy-justify-evenly">
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No3" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No1" />
                <div class="header_rank_No1_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_No1_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No2" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
            </div>
            <div style="background: #fff">
              <div
                v-for="item in 7"
                class="list_item jy-justify-between jy-align-center"
              >
                <div class="jy-align-center">
                  <div class="rank">{{ item + 3 }}</div>
                  <div class="name">张三三</div>
                  <div class="dept">宽城区-吉盛B店</div>
                </div>
                <div class="amount">40.5万</div>
              </div>
              <div class="preview_more jy-justify-end jy-align-center">
                <el-link type="primary">
                  查看更多
                  <div class="arrow_right"></div>
                </el-link>
              </div>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="8" class="list">
        <div class="bg family_bg">
          <div class="content">
            <div class="jy-align-center jy-justify-between">
              <div class="jy-align-center">
                <div class="month">3月</div>
                <div class="title">经纪人业绩排行</div>
              </div>
              <div class="jy-align-center">
                <div class="checked_icon"></div>
                <div class="home">首页</div>
              </div>
            </div>
            <div class="date">2023.04.01 10:00:00更新</div>
            <div class="header_rank jy-align-start jy-justify-evenly">
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No3" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No1" />
                <div class="header_rank_No1_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_No1_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No2" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
            </div>
            <div style="background: #fff">
              <div
                v-for="item in 7"
                class="list_item jy-justify-between jy-align-center"
              >
                <div class="jy-align-center">
                  <div class="rank">{{ item + 3 }}</div>
                  <div class="name">张三三</div>
                  <div class="dept">宽城区-吉盛B店</div>
                </div>
                <div class="amount">40.5万</div>
              </div>
              <div class="preview_more jy-justify-end jy-align-center">
                <el-link type="primary">
                  查看更多
                  <div class="arrow_right"></div>
                </el-link>
              </div>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="8" class="list">
        <div class="bg shop_bg">
          <div class="content">
            <div class="jy-align-center jy-justify-between">
              <div class="jy-align-center">
                <div class="month">3月</div>
                <div class="title">经纪人业绩排行</div>
              </div>
              <div class="jy-align-center">
                <div class="checked_icon"></div>
                <div class="home">首页</div>
              </div>
            </div>
            <div class="date">2023.04.01 10:00:00更新</div>
            <div class="header_rank jy-align-start jy-justify-evenly">
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No3" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No1" />
                <div class="header_rank_No1_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_No1_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
              <div class="jy-flex-col jy-align-center jy-justify-center">
                <img :src="No2" />
                <div class="header_rank_name">东师大街东南A店东南A店</div>
                <div class="jy-align-center header_rank_sub">
                  <div>东北战区</div>
                  <div style="margin-left: 6px">495万</div>
                </div>
              </div>
            </div>
            <div style="background: #fff">
              <div
                v-for="item in 7"
                class="list_item jy-justify-between jy-align-center"
              >
                <div class="jy-align-center">
                  <div class="rank">{{ item + 3 }}</div>
                  <div class="name">张三三</div>
                  <div class="dept">宽城区-吉盛B店</div>
                </div>
                <div class="amount">40.5万</div>
              </div>
              <div class="preview_more jy-justify-end jy-align-center">
                <el-link type="primary">
                  查看更多
                  <div class="arrow_right"></div>
                </el-link>
              </div>
            </div>
          </div>
        </div>
      </el-col>
      <el-col v-for="item in diyList" :key="item.id" :span="8" class="list">
        <div class="bg diy_bg">
          <div class="content">
            <div class="jy-align-center jy-justify-between">
              <div class="jy-align-center">
                <div class="month">{{ item.statisticsTime }}</div>
                <div class="title">{{ item.title }}</div>
              </div>
              <div class="jy-align-center" @click="handleSetHome(item)">
                <div :class="item.isHome ? 'checked_icon' : 'check_icon'"></div>
                <div class="home">首页</div>
              </div>
            </div>
            <div class="date">{{ item.updateTime }}更新</div>

            <div style="background: #fff; margin-top: 12px">
              <div style="height: 572px; overflow: hidden">
                <el-image :src="item.imageUrl"></el-image>
              </div>

              <div class="preview_more jy-justify-end jy-align-center">
                <el-link type="primary">
                  查看更多
                  <div class="arrow_right"></div>
                </el-link>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
    <HallOfHonourPageDetailModal />
  </div>
</template>

<style scoped lang="scss">
.list {
  position: relative;
  height: 732px;
  margin-bottom: 24px;
}
.bg {
  background-size: cover;
  width: 100%;
  height: 100%;
  border-radius: 4px;
}

.broker_bg {
  background: url('@/assets/hallOfHonour_broker.png');
}
.shop_bg {
  background: url('@/assets/hallOfHonour_shop.png');
}
.family_bg {
  background: url('@/assets/hallOfHonour_family.png');
}
.diy_bg {
  background: url('@/assets/hallOfHonour_diy.png');
}
.content {
  padding: 18px;
  .month {
    font-size: 20px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #ffffff;
  }
  .title {
    font-size: 20px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
    margin-left: 12px;
  }
  .check_icon {
    background: url('@/assets/check_icon.png');
    width: 14px;
    height: 14px;
    cursor: pointer;
  }
  .checked_icon {
    background: url('@/assets/checked_icon.png');
    width: 14px;
    height: 14px;
    cursor: pointer;
  }

  .home {
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
    margin-left: 6px;
  }
  .date {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #ffffff;
    margin-top: 6px;
  }
  .header_rank {
    margin-top: 9px;
    padding-bottom: 11px;
    border-bottom: 1px solid #d8dee6;
    .header_rank_No1_name {
      width: 120px;
      font-size: 14px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #646a73;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: #fff;
    }
    .header_rank_No1_sub {
      font-size: 12px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #646a73;
      margin-top: 6px;
      color: #fff;
    }
    .header_rank_name {
      width: 100px;
      font-size: 12px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #646a73;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: #fff;
    }
    .header_rank_sub {
      font-size: 12px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #646a73;
      margin-top: 6px;
      // 浏览器限制最小px为12 只能用缩放实现
      transform: scale(0.8);
      color: #fff;
    }
  }
  .list_item {
    height: 62px;
    border-bottom: 1px solid #d8dee6;
    padding: 0 16px;
    .rank {
      width: 20px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #1f2329;
      margin-right: 25px;
    }
    .name {
      width: 45px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #1f2329;
      margin-right: 25px;
    }
    .dept {
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #646a73;
    }
    .amount {
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #1f2329;
    }
  }
  .preview_more {
    height: 46px;
    padding-right: 12px;
    .arrow_right {
      background: url('@/assets/arrow_right_blue.png');
      width: 14px;
      height: 14px;
      margin-left: 6px;
    }
  }
}
</style>

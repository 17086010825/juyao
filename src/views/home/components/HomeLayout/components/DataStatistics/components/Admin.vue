<!--

 * @Author: bowen
 * @Date: 2023-04-20 09:43:26
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 15:02:31
 * @Description: 管理员权限下数据统计
-->
<script setup lang="ts"></script>

<template>
  <div style="height: 100%">
    <el-row :gutter="48" style="height: 100%">
      <el-col :span="8" class="jy-align-center" style="display: flex">
        <div class="jy-align-center jy-justify-between statistics">
          <div>
            <div class="title">本月业绩</div>
            <div class="jy-align-center">
              <div class="compare">较上个月</div>
              <div class="down_icon"></div>
              <div class="compare_value">35%</div>
            </div>
            <div class="jy-align-baseline" style="margin-top: 14px">
              <div class="rank">13.55</div>
              <div class="rank_unit">万</div>
            </div>
          </div>
          <div class="performance_pic"></div>
        </div>
      </el-col>
      <el-col
        :span="8"
        class="jy-align-center"
        style="border-left: 1px solid #e4e7ec; display: flex"
      >
        <div class="jy-align-center jy-justify-between statistics">
          <div>
            <div class="title">店均业绩</div>
            <div class="jy-align-center">
              <div class="compare">较上个月</div>
              <div class="up_icon"></div>
              <div
                class="compare_value"
                style="color: #1f2329; margin-left: 4px"
              >
                35%
              </div>
            </div>
            <div class="jy-align-baseline" style="margin-top: 14px">
              <div class="rank">109</div>
              <div class="rank_unit">单</div>
            </div>
          </div>
          <div class="shop_performance_pic"></div>
        </div>
      </el-col>
      <el-col
        :span="8"
        class="jy-align-center"
        style="border-left: 1px solid #e4e7ec; display: flex"
      >
        <div class="jy-align-center jy-justify-between statistics">
          <div>
            <div class="title">人均业绩</div>
            <div class="jy-align-center">
              <div class="compare">较上次</div>
              <div class="up_icon"></div>
              <div class="compare_value">214</div>
            </div>
            <div class="jy-align-baseline" style="margin-top: 14px">
              <div class="rank">1.21</div>
              <div class="rank_unit">万</div>
            </div>
          </div>
          <div class="people_performance_pic"></div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.statistics {
  width: 100%;
  .title {
    font-size: 16px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #1f2329;
    margin-bottom: 4px;
  }
  .compare {
    color: #646a73;
    margin-right: 6px;
    font-size: 14px;
  }
  .compare_value {
    color: #1f2329;
    margin-left: 4px;
    font-size: 14px;
  }
  .rank {
    font-size: 28px;
    font-family: HelveticaNeue-BoldCond, HelveticaNeue;
    font-weight: normal;
    color: #1f2329;
  }
  .rank_unit {
    font-size: 14px;
    font-family: HelveticaNeue-BoldCond, HelveticaNeue;
    font-weight: normal;
    color: #1f2329;
    margin-left: 6px;
  }
}
.down_icon {
  background: url('@/assets/descend.png');
  width: 20px;
  height: 20px;
  background-size: cover;
}

.up_icon {
  background: url('@/assets/up.png');
  width: 20px;
  height: 20px;
  background-size: cover;
}

.performance_pic {
  background: url('@/assets/home_currentMonth.png');
  width: 66px;
  height: 66px;
  background-size: cover;
}
.shop_performance_pic {
  background: url('@/assets/home_shop_performance.png');
  width: 66px;
  height: 66px;
  background-size: cover;
}
.people_performance_pic {
  background: url('@/assets/home_people_performance.png');
  width: 66px;
  height: 66px;
  background-size: cover;
}
</style>

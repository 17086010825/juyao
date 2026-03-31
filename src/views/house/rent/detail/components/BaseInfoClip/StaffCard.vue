<!--
 * @Description: 相关经纪人卡片
 * @Date: 2023-02-22 16:59:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 10:07:46
 * @FilePath: \juyao-platform\src\views\house\rent\detail\components\BaseInfoClip\StaffCard.vue
-->
<script lang="ts" setup>
defineProps({
  tag: String, // 标签
  tel: String, // 手机号
  name: String, // 姓名
  dept: String, // 部门
  // 日期
  date: {
    type: [String, Number],
    default: null,
  },
  dateTitle: {
    type: String,
    default: '录入时间',
  },
  endDate: {
    type: [String, Number],
    default: null,
  },
  endDateTitle: {
    type: String,
    default: '结束时间',
  },
  // 原因
  reason: {
    type: String,
    default: null,
  },
})
</script>
<template>
  <div class="staff-card">
    <!-- 标题 -->
    <div class="title-bar">
      <div class="tag" :class="name ? 'tag-enable' : 'tag-unable'">{{ tag }}</div>
      <div class="title">{{ name ? name : tag }}</div>
    </div>
    <div v-if="name" class="hz-flex-row-end sub-title">
      <span>{{ dept || '--' }}：</span>
      <span>部门名称</span>
    </div>

    <div class="hz-flex-row-end sub-title">
      <span>{{ tel || '--' }}：</span>
      <span>联系电话</span>
    </div>
    <!-- 时间 -->
    <div v-if="date" class="hz-flex-row-end sub-title">
      <span>{{ date || '--' }}：</span>
      <span>{{ dateTitle }}</span>
    </div>

    <div v-if="endDate" class="hz-flex-row-end sub-title">
      <span>{{ endDate || '--' }}：</span>
      <span>{{ endDateTitle }}</span>
    </div>

    <div v-if="reason" class="hz-flex-row-end sub-title">
      <el-popover placement="top" trigger="click" width="180" popper-class="hz-popover">
        <div>{{ reason }}</div>
        <template #reference>
          <div class="hz-text-overflow pop-max-width">
            <span>{{ reason || '--' }}</span>
          </div>
        </template>
      </el-popover>
      <span>：封盘原因</span>
    </div>

    <div class="bottom-box">
      <slot name="btn" />
    </div>
  </div>
</template>
<style lang="scss" scoped>
@import '@/views/house/second/detail/components/BaseInfoClip/baseInfo.scss';

.staff-card {
  position: relative;
  width: 100%;
  min-height: 116px;
  padding: 10px 18px 7px 0;
  background: #ffffff;
  border-bottom: 1px solid #dbdee9;
  border-right: 1px solid #dbdee9;

  .title-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .tag {
      display: flex;
      align-items: center;
      padding-left: 10px;
      width: 96px;
      height: 32px;
      font-size: 14px;
      color: #ffffff;
    }

    .tag-enable {
      background-image: url('@/assets/arrow_enable.png');
    }

    .tag-unable {
      background-image: url('@/assets/arrow_unable.png');
    }

    .title {
      font-size: 14px;
      font-weight: 600;
      color: #1f2329;
    }
  }

  .sub-title {
    height: 22px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #646a73;
    line-height: 22px;

    @media screen and (max-width: 2140px) {
      .pop-max-width {
        max-width: 190px;
      }
    }

    @media screen and (max-width: 1800px) {
      .pop-max-width {
        max-width: 130px;
      }
    }

    @media screen and (max-width: 1530px) {
      .pop-max-width {
        max-width: 120px;
      }
    }

    @media screen and (max-width: 1080px) {
      .pop-max-width {
        max-width: 120px;
      }
    }
  }

  .bottom-box {
    position: absolute;
    bottom: 8px;
    z-index: 1;
    left: 6px;
  }
}
</style>

<!--
 * @Description: 租赁-房源详情组件(住宅)
 * @Date: 2023-01-12 16:11:58
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 13:40:07
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\houseDetail\HouseDetailResidence.vue
-->
<script lang="ts" setup>
import TextItem from '@/views/house/second/detail/components/BaseInfoClip/TextItem.vue'
import TitleBar from '@/components/TitleBar/index.vue'
import ShowMore from '@/views/house/rent/detail/components/houseDetail/ShowMore.vue'

defineProps({
  detailData: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const title = ref('房源详细信息')
</script>
<template>
  <div class="houseDetails">
    <TitleBar>
      <template #title>{{ title }}</template>
    </TitleBar>
    <div class="title-content">
      <div class="text-box">
        <text-item label="租期:">{{
          detailData.leaseTypeName || '-'
        }}</text-item>
        <text-item label="房屋装修:">
          {{ detailData.fitUpName || '-' }}
        </text-item>
        <text-item label="房屋朝向:">
          {{ detailData.directionName || '-' }}</text-item
        >
      </div>
      <div class="text-box">
        <text-item label="有无电梯:">
          {{ detailData.elevator || '-' }}
        </text-item>
        <text-item label="房屋梯户:">
          {{ detailData.elevatorFamily }}
        </text-item>
        <text-item label="房屋类型:">{{
          detailData.houseTypeName || '-'
        }}</text-item>
      </div>
      <div class="text-box">
        <text-item label="把山临街:">
          {{ detailData.situationName || '-' }}</text-item
        >
        <text-item label="看房方式:">
          {{ detailData.watchModeName || '-' }}
        </text-item>
        <text-item label="房屋来源:">{{
          detailData.housingSource || '-'
        }}</text-item>
      </div>
      <div class="text-box">
        <text-item label="房屋配套:">{{
          detailData.houseMatchingName || '-'
        }}</text-item>
      </div>
      <ShowMore label="备注" :content="detailData.remark" />
      <div class="dashed" />
      <div class="text-box">
        <text-item label="小区地址:">{{ detailData.address || '-' }}</text-item>
        <text-item label="建筑年代:">
          {{ detailData.ownershipYears || '-' }}
        </text-item>
        <text-item label="产权年限:">
          {{ detailData.ownershipYearsName || '-' }}
        </text-item>
      </div>
      <div class="text-box">
        <text-item label="绿化率:">{{
          detailData.greenRatio || '-'
        }}</text-item>
        <text-item label="容积率:">
          {{ detailData.plotRatio || '-' }}
        </text-item>
        <text-item label="车位比:">
          {{ detailData.parkingRatio || '-' }}
        </text-item>
      </div>
      <div class="text-box">
        <text-item label="地上停车位:">{{
          detailData.groundParking || '-'
        }}</text-item>
        <text-item label="地下停车位:">
          {{ detailData.undergroundParking || '-' }}
        </text-item>
        <text-item label="开发商:">
          {{ detailData.developers || '-' }}
        </text-item>
      </div>
      <div class="text-box">
        <text-item label="物业名称:">{{
          detailData.propertyCompany || '-'
        }}</text-item>
        <text-item label="物业电话:">
          {{ detailData.propertyTel || '-' }}
        </text-item>
        <text-item label="物业费:">
          {{ detailData.propertyCost || '-' }}
        </text-item>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.houseDetails {
  margin-top: 24px;
}

.text-box {
  display: flex;
  margin-bottom: 16px;
  height: 22px;
  font-size: 14px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #989ea6;
  line-height: 22px;
}

.dashed {
  border-bottom: 1px dashed #dbdee9;
  margin: 20px 0;
}

:deep(.el-cascader--medium) {
  width: 150x;
}

.quarters-name {
  display: flex;

  .change-button {
    margin-left: 5px;
  }

  .change-button-copy {
    display: block;
    margin-left: 5px;
    width: 52px;
    line-height: 31px;
  }
}

.little-title {
  margin-bottom: 10px;
  font-weight: 500;
}
</style>

<!--
 * @Author: bowen
 * @Date: 2022-10-12 08:36:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 09:23:08
 * @Description: 基本信息
-->
<script setup lang="ts">
import BlueTitleBar from '@/components/TitleBar/blue.vue'
import EditSaleInfoModalVue from './components/EditSaleInfoModal/index.vue'
import { useInfoStore } from '../../store/useInfoStore'
import useEnum from '@/hook/useEnum'

import useFormatEnum from '@/views/house/newHouse/hooks/useFormatEnum'
import { saleAllInfo } from '@/api/house/newHouse/detail'

const infoStore = useInfoStore()

defineProps({ id: String, hideEditBtn: Boolean })

const { enumMap, initEnum } = useEnum()
const { formatEnum2String } = useFormatEnum(enumMap.value)

const saleInfo = ref<any>({})

/** 只执行一次 */
const once = ref(true)

const purpose = computed(() => {
  return formatEnum2String('HousePurposeEnum', infoStore.houseInfo.purpose)
})

const houseType = computed(() => {
  return formatEnum2String('HouseTypeEnum', infoStore.houseInfo.houseType)
})

const room = computed(
  () => `${infoStore.houseInfo.room?.replace(/,/g, '室 | ')}室`,
)

const editSaleInfo = reactive({
  visible: false,
  title: '编辑销售信息',
})

const getSaleInfo = async () => {
  const res = await saleAllInfo({ houseId: infoStore.houseInfo.id })
  saleInfo.value = res.data
  once.value = false
}

initEnum()

watchEffect(() => {
  if (infoStore.houseInfo.id && once.value) {
    getSaleInfo()
  }
})
</script>

<template>
  <div class="baseInfo">
    <BlueTitleBar>
      <template #title>基本信息</template>
    </BlueTitleBar>
    <el-descriptions>
      <el-descriptions-item label="户室：">{{ room }}</el-descriptions-item>
      <el-descriptions-item label="总价区间："
        >{{ infoStore.houseInfo.totalPriceMin }}万 -
        {{ infoStore.houseInfo.totalPriceMax }}万</el-descriptions-item
      >
      <el-descriptions-item label="建面区间："
        >{{ infoStore.houseInfo.areaMin }}m² -
        {{ infoStore.houseInfo.areaMax }}m²</el-descriptions-item
      >

      <el-descriptions-item label="参考单价："
        >{{ infoStore.houseInfo.referencePrice }}元/m²</el-descriptions-item
      >

      <el-descriptions-item label="装修：">{{
        infoStore.houseInfo.renovation
      }}</el-descriptions-item>
      <el-descriptions-item label="用途：">{{ purpose }}</el-descriptions-item>
      <el-descriptions-item label="类型：">
        <el-tooltip effect="dark" :content="houseType" placement="bottom-start">
          {{
            houseType.split(',')?.length > 2
              ? houseType.split(',')[0] + ',' + houseType.split(',')[1] + '...'
              : houseType
          }}
        </el-tooltip>
      </el-descriptions-item>
      <el-descriptions-item label="产权年限：">{{
        enumMap['OwnershipYearsEnum']?.find(
          (i) => i.code === infoStore.houseInfo.property,
        )?.label ?? '-'
      }}</el-descriptions-item>
      <el-descriptions-item label="占地面积"
        >{{ infoStore.houseInfo.areaCovered }}m²</el-descriptions-item
      >
      <el-descriptions-item label="建筑面积"
        >{{ infoStore.houseInfo.areaBuild }}m²</el-descriptions-item
      >
      <el-descriptions-item label="楼栋总栋数">{{
        infoStore.houseInfo.totalTung
      }}</el-descriptions-item>
      <el-descriptions-item label="房屋总套数">{{
        infoStore.houseInfo.totalHouse
      }}</el-descriptions-item>

      <!-- <el-descriptions-item label="产权年限：">{{ infoStore.houseInfo.property }}年</el-descriptions-item> -->
      <el-descriptions-item label="绿化率：">{{
        infoStore.houseInfo.greenRatio
      }}</el-descriptions-item>
      <el-descriptions-item label="容积率：">{{
        infoStore.houseInfo.plotRatio
      }}</el-descriptions-item>
      <el-descriptions-item label="车位比：">{{
        infoStore.houseInfo.spaceRatio
      }}</el-descriptions-item>
      <el-descriptions-item label="地上车位数：">{{
        infoStore.houseInfo.onSpaceNumber
      }}</el-descriptions-item>
      <el-descriptions-item label="地下车位数：">{{
        infoStore.houseInfo.lowerSpaceNumber
      }}</el-descriptions-item>
      <!-- <el-descriptions-item label="经度：">{{ infoStore.houseInfo.addressLongitude }}</el-descriptions-item>
            <el-descriptions-item label="纬度：">{{ infoStore.houseInfo.addressLatitude }}</el-descriptions-item> -->
    </el-descriptions>
    <BlueTitleBar>
      <template #title>物业信息</template>
    </BlueTitleBar>
    <el-descriptions>
      <el-descriptions-item label="物业公司：">{{
        infoStore.houseInfo.propertyCompany
      }}</el-descriptions-item>
      <el-descriptions-item label="物业电话：">{{
        infoStore.houseInfo.propertyPhone
      }}</el-descriptions-item>
      <el-descriptions-item label="物业费："
        >{{ infoStore.houseInfo.propertyFee }}元/m² -
        {{ infoStore.houseInfo.propertyFeeEnd }}元/m²</el-descriptions-item
      >
      <el-descriptions-item label="开发商：">{{
        infoStore.houseInfo.developers
      }}</el-descriptions-item>
    </el-descriptions>
    <BlueTitleBar>
      <template #title>销售信息</template>
      <template v-if="!hideEditBtn" #right>
        <el-button @click="editSaleInfo.visible = true">编辑</el-button>
      </template>
    </BlueTitleBar>
    <template v-if="infoStore.houseInfo.flagConceal === 0">
      <el-descriptions title="住房宝销售信息">
        <el-descriptions-item label="市场经理：">{{
          infoStore.houseInfo.managerUserName
        }}</el-descriptions-item>
        <el-descriptions-item label="市场主管：">{{
          infoStore.houseInfo.directorUserName
        }}</el-descriptions-item>
        <el-descriptions-item label="驻场："
          >{{ infoStore.houseInfo.onSiteUserName
          }}<el-tag style="margin-left: 6px"
            >联系人</el-tag
          ></el-descriptions-item
        >
      </el-descriptions>
      <el-divider border-style="dashed" />
    </template>

    <el-descriptions title="我方销售信息">
      <el-descriptions-item
        v-for="item in saleInfo.busMarketVOList"
        :key="item.id"
        label="销售人员："
      >
        {{ item.userName }}
        <el-tag v-if="item.flagContact" style="margin-left: 6px">联系人</el-tag>
      </el-descriptions-item>
    </el-descriptions>
    <BlueTitleBar>
      <template #title>楼盘卖点</template>
    </BlueTitleBar>
    <div style="margin-bottom: 24px; padding: 0 12px">
      <div v-for="item in infoStore.houseInfo.infoSellVOList" :key="item.id">
        <span>【{{ item.sellTypeName }}】</span>
        <span>{{ item.sellContent }}</span>
      </div>
    </div>
    <BlueTitleBar>
      <template #title>销售笔记</template>
    </BlueTitleBar>
    <div style="padding: 0 12px">
      <div v-html="infoStore.houseInfo.saleNote" />
    </div>
  </div>

  <EditSaleInfoModalVue
    :visible="editSaleInfo.visible"
    :title="editSaleInfo.title"
    @close="editSaleInfo.visible = false"
    @after-modal-submit="
      () => {
        editSaleInfo.visible = false
        infoStore.getHouseInfo()
        getSaleInfo()
      }
    "
  />
</template>

<style lang="scss" scoped>
.baseInfo {
  background-color: var(--el-bg-color);

  :deep(.el-descriptions) {
    padding: 0 24px;
  }
}
</style>

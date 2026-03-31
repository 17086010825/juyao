<!--
 * @Author: bowen
 * @Date: 2022-10-12 09:10:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-06 08:29:33
 * @Description: 楼盘沙盘
-->
<script setup lang="ts">
import { useInfoStore } from '@/views/house/newHouse/detail/store/useInfoStore'

import useData from './hooks/useData'

import hideIcon from '@/assets/hide.webp'
import showIcon from '@/assets/show.webp'

const props = defineProps({
  id: { type: String, required: true },
})

const infoStore = useInfoStore()

const activatedList = ref([])

const imageBlock = reactive({
  width: 860,
  height: 580,
})

const checkAll = ref(true)
// 不确定状态
const isIndeterminate = ref(false)

const { searchParams, typeTagEnum, data, buildingList, buildingInfo, get, getSandboxDetail } = useData(props.id)

const active = ref(null)

const saleType = {
  在售: '',
  待售: { tag: 'warning', list: 'warning' },
  售罄: { tag: 'danger', list: 'infoTag' },
}

const handleShow = (item) => {
  active.value === item.tungCode ? (active.value = null) : (active.value = item.tungCode)
  getSandboxDetail(item.tungCode)
}

const handleCheckAllChange = (val: boolean) => {
  if (val) {
    // 全选
    searchParams.roomCodes = typeTagEnum.value.map((i) => i.optionCode)
  } else {
    // 非全选
    searchParams.roomCodes = []
  }
  isIndeterminate.value = false
  get()
}

const handleCheckedCitiesChange = (value: string[]) => {
  // 判断排除0以外的选择数量
  const checkedCount = value.findIndex((i) => Number(i) === 0) !== -1 ? value.length - 1 : value.length
  // 全部选中
  if (checkedCount === typeTagEnum.value.length - 1) {
    checkAll.value = true
    searchParams.roomCodes.push(0)
  } else {
    // 没有全选
    checkAll.value = false
    // 移除全部代表的code0
    if (searchParams.roomCodes.includes(0)) {
      searchParams.roomCodes.splice(searchParams.roomCodes.indexOf(0), 1)
    }
  }
  // 状态设置为不确定
  isIndeterminate.value = checkedCount > 0 && checkedCount < typeTagEnum.value.length - 1
  get()
}
const handleChangeCheckBox = () => {
  get()
}

watch(
  () => buildingList.value,
  (list) => {
    if (list.length) {
      list.forEach((item) => (item.visible = false))
      activatedList.value = list
    } else {
      activatedList.value = []
    }
  }
)

get()
</script>

<template>
  <div class="jy-flex-row">
    <div class="building_sandBox">
      <div class="building_sandBox_tool jy-justify-between jy-align-center">
        <div class="jy-flex-row">
          <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAllChange">全部</el-checkbox>
          <el-checkbox-group v-model="searchParams.roomCodes" @change="handleCheckedCitiesChange">
            <el-checkbox v-for="item in typeTagEnum.filter((i) => i.optionCode !== 0)" :key="item.optionCode"
              :label="item.optionCode">{{ item.optionName }}</el-checkbox>
          </el-checkbox-group>
        </div>

        <el-checkbox-group v-model="searchParams.saleCodes" @change="handleChangeCheckBox">
          <el-checkbox :label="1" class="orange">待售</el-checkbox>
          <el-checkbox :label="2" class="blue">在售</el-checkbox>
          <el-checkbox :label="3" class="grey">售罄</el-checkbox>
        </el-checkbox-group>
      </div>
      <div class="building_sandBox_block" :style="{ backgroundImage: `url(${data.sandMapUrl})` }">
        <template v-for="item in activatedList" :key="item.id">
          <div class="building_block drop_block"
            :class="active === item.tungCode ? 'danger' : saleType[item.saleStatus].list" :style="{
              position: 'absolute',
              left: item.placeX * imageBlock.width + 'px',
              top: item.placeY * imageBlock.height + 'px',
            }" @click="item.visible = true">
            {{ item.tungName }}
          </div>
        </template>
      </div>
    </div>

    <div style="width: 360px; margin-top: 24px" class="info_box">
      <div class="title jy-align-center">{{ infoStore.houseInfo.villageName }}-楼栋户型信息</div>
      <div class="box">
        <div v-for="item in buildingList" :key="item.id" class="item">
          <div class="item_header jy-align-center">
            <div @click="handleShow(item)">
              <img :src="active === item.tungCode ? hideIcon : showIcon" alt="" class="icon" />
            </div>
            <div class="name">{{ item.tungName }}</div>
            <el-tag effect="plain" :type="item.status === '现房' ? 'success' : ''" style="margin-left: 19px">{{
              item.status
            }}</el-tag>
            <el-tag effect="dark" :type="saleType[item.saleStatus].tag" style="margin-left: 19px">{{
              item.saleStatus
            }}</el-tag>
          </div>
          <div v-if="active === item.tungCode" class="item_content">
            <div class="info border_bottom">
              {{
                `共${buildingInfo.unit}个单元 最高${buildingInfo.numStorey}层 共${buildingInfo.numHousehold}户
                            ${buildingInfo.ladderHousehold}`
              }}
            </div>

            <div v-for="item in buildingInfo.houseTypeVOList" :key="item.areaBuild"
              class="jy-align-center type_info border_bottom">
              <div>户室：{{ `${item.numBedroom}室${item.numLivingRoom}厅${item.numRestRoom}卫` }}</div>
              <div style="margin-left: 42px">面积：{{ item.areaBuild }}m²</div>
              <el-tag effect="dark" :type="saleType[item.status].tag" style="margin-left: 12px">{{
                item.status
              }}</el-tag>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.building_sandBox {
  width: 860px;
  // height: 580px;
  margin-top: 24px;

  &_tool {
    height: 46px;
    width: 100%;
    padding: 0 12px 0 19px;
    border: 1px solid #dbdee9;

    .blue {
      background-color: #3370ff;
      padding: 0 12px;
      color: #fff;
      border-radius: 3px;

      :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
        color: #fff;
      }

      :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
        background-color: #fff;
        border-color: #fff;
      }

      :deep(.el-checkbox__inner::after) {
        border-color: #3370ff;
      }

      :deep(.el-checkbox__inner:hover) {
        border-color: #fff;
      }
    }

    .orange {
      background-color: #ff7100;
      padding: 0 12px;
      color: #fff;
      border-radius: 3px;

      :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
        color: #fff;
      }

      :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
        background-color: #fff;
        border-color: #fff;
      }

      :deep(.el-checkbox__inner::after) {
        border-color: #ff7100;
      }

      :deep(.el-checkbox__inner:hover) {
        border-color: #fff;
      }
    }

    .grey {
      background-color: #646a73;
      padding: 0 12px;
      color: #fff;
      border-radius: 3px;

      :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
        color: #fff;
      }

      :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
        background-color: #fff;
        border-color: #fff;
      }

      :deep(.el-checkbox__inner::after) {
        border-color: #646a73;
      }

      :deep(.el-checkbox__inner:hover) {
        border-color: #fff;
      }
    }

    :deep(.el-checkbox) {
      margin-right: 12px;
    }
  }

  &_block {
    width: 860px;
    height: 580px;
    position: relative;
    background: url('https://pic6.ajkimg.com/loupan_district/7f3f16cc80c24727357ea889a693cf40?imageMogr2/format/jpg/thumbnail/2000x2000');

    background-size: cover;
  }

  .drop_block {
    transform: translate(-50%, -50%);
  }
}

.building_block {
  position: relative;
  background-color: #3370ff;
  color: var(--el-color-white);
  min-width: 50px;
  padding: 0 6px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;

  &::after {
    content: '';
    position: absolute;
    background-color: #3370ff;
    width: 10px;
    height: 10px;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
  }
}

.warning {
  position: relative;
  background-color: #ff7100;
  color: var(--el-color-white);
  min-width: 50px;
  padding: 0 6px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;

  &::after {
    content: '';
    position: absolute;
    background-color: #ff7100;
    width: 10px;
    height: 10px;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
  }
}

.infoTag {
  position: relative;
  background-color: var(--jy-color-grey);
  color: var(--el-color-white);
  min-width: 50px;
  padding: 0 6px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;

  &::after {
    content: '';
    position: absolute;
    background-color: var(--jy-color-grey);
    width: 10px;
    height: 10px;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
  }
}

.danger {
  position: relative;
  background-color: var(--el-color-danger);
  color: var(--el-color-white);
  min-width: 50px;
  padding: 0 6px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;

  &::after {
    content: '';
    position: absolute;
    background-color: var(--el-color-danger);
    width: 10px;
    height: 10px;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
  }
}

.info_box {
  margin-left: 24px;

  .title {
    font-size: 20px;
    font-weight: 600;
    height: 46px;
  }

  .box {
    border: 1px solid #dbdee9;
    border-bottom: 0;
    width: 100%;
    min-width: 360px;

    .item {
      &_header {
        border-bottom: 1px solid #dbdee9;
        padding: 0px 16px;
        height: 42px;

        .icon {
          width: 18px;
          height: 18px;
          cursor: pointer;
        }

        .name {
          margin-left: 9px;
          font-size: 14px;
        }

        .tag {
          margin-left: 19px;
          font-size: 14px;
        }
      }

      &_content {
        background-color: #f7f8fa;
        padding: 0px 16px;
        border-bottom: 1px solid #dbdee9;
        font-size: 14px;

        .info {
          padding: 12px 0;
          font-size: 14px;
        }

        .type_info {
          font-size: 14px;
          padding: 12px 0;
        }

        .border_bottom:not(:last-child) {
          border-bottom: 1px dashed #dbdee9;
        }
      }
    }
  }
}
</style>

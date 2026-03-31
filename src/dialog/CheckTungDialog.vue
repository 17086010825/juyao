<!--
 * @Description: 公共dialog:选择座栋
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-10 09:59:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-18 10:55:12
-->
<script setup lang="ts">
import useCheckTungDialog from '@/dialog/hook/useCheckTungDialog'
import { isLoading as loading } from '@/utils/http'
import useJump from '@/hook/useJump'

const emits = defineEmits(['close', 'submit', 'linkClose'])
const props = defineProps({
  // 查询座栋和单元号的参数 houseId：房源id; code:房源code
  paramsType: {
    type: String as PropType<'houseId' | 'villageCode'>,
    required: true,
  },
  // 房源id
  houseId: {
    type: String,
    default: null,
  },
  // 小区code
  villageCode: {
    type: String,
    default: null,
  },
  // 是否有跳转楼盘字典纠错连接
  hasLink: {
    type: Boolean,
    default: false,
  },
})

const { jumpMenu } = useJump()
const { init, checkTungDialog, handleClickTung, handleClickUnit, handleClickRoom, closeCheckTungDialog } =
  useCheckTungDialog(props, emits)

const handleLinkMenu = () => {
  jumpMenu('errorCorrection', {})
  emits('linkClose')
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      title="选择座栋"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeCheckTungDialog(emits)
        }
      "
    >
      <div v-if="hasLink" class="tung-header">
        <span>注：如果找不到您要录入的座栋，可点击</span>
        <el-button link type="primary" @click="handleLinkMenu">楼盘字典纠错</el-button>
        <span>错误解决后方可录入，</span>
        <span>通过楼盘字典纠错可获得经纪人人积分哦~</span>
      </div>
      <div class="house-number-container">
        <!-- 座栋 -->
        <div class="tung-wrap">
          <div class="title">座栋名称</div>
          <div v-if="checkTungDialog.tungAndUnitList?.length" class="cell-box">
            <div
              v-for="(item, index) in checkTungDialog.tungAndUnitList"
              :key="`item1_${index}`"
              :class="['cell-box-item', checkTungDialog.tungActive === index ? 'cell-active' : '']"
              @click="handleClickTung(item, index)"
            >
              {{ item.name }}
            </div>
          </div>
          <div v-else class="no-data">暂无数据</div>
        </div>
        <!-- 单元 -->
        <div class="unit-wrap">
          <div class="title">单元名称</div>
          <div v-if="checkTungDialog.unitList?.length" class="cell-box">
            <div
              v-for="(item, index) in checkTungDialog.unitList"
              :key="`item1_${index}`"
              :class="['cell-box-item', checkTungDialog.unitActive === index ? 'cell-active' : '']"
              @click="handleClickUnit(item, index)"
            >
              {{ item.name }}
            </div>
          </div>
          <div v-else class="no-data">暂无数据</div>
        </div>

        <!-- 户室 -->
        <div class="room-list-content">
          <template v-if="checkTungDialog.roomList?.length">
            <div v-for="(items, index1) in checkTungDialog.roomList" :key="`item_${index1}`">
              <div class="room-wrap">
                <template v-if="index1 == 0">
                  <div
                    v-for="(item1, index) in checkTungDialog.roomList[0].houseList"
                    :key="`item2_${index}`"
                    class="room-wrap-item"
                  >
                    第{{ index + 1 }}户
                  </div>
                </template>
              </div>
              <div class="sub-room-wrap">
                <div
                  v-for="(item2, index) in items.houseList"
                  :key="`item1_${index}`"
                  class="sub-room-wrap-item"
                  @click="handleClickRoom(items, item2)"
                >
                  {{ item2.name }}
                </div>
              </div>
            </div>
          </template>
          <div v-else class="no-data">暂无户室数据</div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.tung-header {
  padding-bottom: 10px;
}
.house-number-container {
  display: flex;
  .tung-wrap,
  .unit-wrap {
    width: 200px;
  }
  .title {
    border: 1px solid #3370ff;
    background-color: #3370ff;
    text-align: center;
    line-height: 40px;
    font-size: 16px;
    color: #fff;
    font-weight: bold;
  }
  .cell-box {
    border-left: 1px solid #ddd;
    border-right: 1px solid #ddd;
    .cell-box-item {
      border-bottom: 1px solid #ddd;
      height: 40px;
      line-height: 40px;
      text-align: center;
      font-size: 14px;
      background-color: transparent;
      cursor: pointer;
    }
    .cell-active {
      background-color: rgba(236, 245, 255, 1);
    }
  }
  .room-active {
    background-color: rgba(236, 245, 255, 1);
  }
  .no-data {
    text-align: center;
    height: 200px;
    line-height: 200px;
    border: 1px solid #ddd;
  }
  .room-wrap {
    // width: 200px;
    display: flex;
    align-items: center;
    .room-wrap-item {
      width: 100px;
      display: flex;
      align-items: center;
      background-color: #f1f1f1;
      color: #333;
      border-bottom: 1px solid #ddd;
      border-right: 1px solid #ddd;
      text-align: center;
      line-height: 40px;
      font-size: 14px;
      font-weight: bold;
      justify-content: center;
    }
  }
  .sub-room-wrap {
    display: flex;
    align-items: center;
    .sub-room-wrap-item {
      width: 100px;
      height: 40px;
      color: #333;
      font-weight: bold;
      text-align: center;
      border: 1px solid #ddd;
      border-top: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      cursor: pointer;
      &:hover {
        background-color: rgb(236, 245, 255);
      }
    }
  }
}
:deep(.el-dialog__body) {
  padding-top: 10px;
}
</style>

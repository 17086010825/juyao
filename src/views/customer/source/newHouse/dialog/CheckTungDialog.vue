<!--
 * @Description: 选择座栋
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 08:33:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-10 09:54:33
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
// import { useCheckTungDialogStore } from '@/views/customer/source/newHouse/store/useCheckTungDialogStore'
import useCheckTungDialog from '@/views/customer/source/newHouse/hook/useCheckTungDialog'
import { isLoading as loading } from '@/utils/http'

const emits = defineEmits(['close', 'submit'])
const { checkTungDialog, closeCheckTungDialog, requestRoomListByTungUnit, requestTungAndUnitList } =
  useCheckTungDialog()
// const { closeCheckTungDialog } = useCheckTungDialogStore()
const props = defineProps({
  // 房源id
  houseId: {
    type: String,
    required: true,
  },
})

// 单元列表
const unitList = ref([])

// 座栋
const tungActive = ref(0)

// 单元名称
const unitActive = ref(0)

// 户室
const roomActive = ref(null)

// 最大楼层
// const maxFloor = ref('')

const tungAndUnitList = ref([])

// 点击座栋，默认查询该座栋下的第一个单元所对应的户室列表
const handleClickTung = (row, index) => {
  checkTungDialog.unitList = row.children
  tungActive.value = index
  unitActive.value = 0
  getRoomList(row.children[0].code)
}

// 点击单元获取该单元下的户室列表
const handleClickUnit = (row, index) => {
  unitActive.value = index
  getRoomList(row.code)
}

const handleClickRoom = (row, subRow) => {
  // console.log('row1:::', row1)
  // console.log('row2:::', row2)
  const findTung = checkTungDialog.tungAndUnitList[tungActive.value] || {}
  const findUnit = checkTungDialog.unitList[unitActive.value] || {}

  emits('submit', {
    tung: findTung,
    unit: findUnit,
    room: subRow,
    maxFloor: row.maxFloor,
  })
}

// 获取户室列表
const getRoomList = async (code: string) => {
  await requestRoomListByTungUnit(encodeURI(encodeURI(code)))
}

const init = async () => {
  await requestTungAndUnitList(props.houseId)
  await getRoomList(checkTungDialog.unitList[0]?.code)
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
      <div class="house-number-container">
        <!-- 座栋 -->
        <div class="tung-wrap">
          <div class="title">座栋名称</div>
          <div v-if="checkTungDialog.tungAndUnitList?.length" class="cell-box">
            <div
              v-for="(item, index) in checkTungDialog.tungAndUnitList"
              :key="`item1_${index}`"
              :class="['cell-box-item', tungActive === index ? 'cell-active' : '']"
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
              :class="['cell-box-item', unitActive === index ? 'cell-active' : '']"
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
</style>

<!--
 * @Description: 创建租赁交易
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-03 08:22:24
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-30 14:20:03
-->

<script setup lang="ts">
import ChooseHouse from './components/ChooseHouse/index.vue'
import { useCreateTrade } from './hook/useCreateTrade'
import { usePageEnum } from './hook/usePageEnum'
import TradeCreateSuccess from '@/views/trade/components/TradeCreateSuccess.vue'
import useDialog from '@/hook/useDialog'
import ChoosePassenger from '../../components/ChoosePassenger.vue'
const formRef = ref()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  pageType,
  houseInfo,
  passengerInfo,
  formData,
  init,
  onSubmit,
  passengerComplete,
  houseComplete,
} = useCreateTrade(formRef, openDialog)
const { enumMap, initEnum } = usePageEnum()
function openHouseDialog() {
  openDialog('chooseHouse')
}
function openPassengerDialog() {
  openDialog('passenger')
}
function closeHouse(row) {
  closeDialog('chooseHouse')
  return row
}
function closePassenger(row) {
  closeDialog('passenger')
  return row
}
initEnum()
init()
</script>

<template>
  <div class="box rentTradeCreateBox">
    <el-form ref="formRef" label-width="100px" :model="formData">
      <main class="main">
        <div class="house-info main-item">
          <header class="title">
            <div>房源信息</div>
            <el-button
              v-if="formData.houseId !== ''"
              link
              type="primary"
              @click="openHouseDialog"
              >更换房源</el-button
            >
          </header>
          <section
            v-if="formData.houseId === ''"
            class="info-box empty"
            @click="openHouseDialog"
          >
            <div class="empty-box">
              <div class="icon">+</div>
              <div>选择房源</div>
            </div>
          </section>
          <section v-else class="info-box">
            <el-image
              class="house-pic"
              :src="houseInfo.coverUrl"
              :preview-src-list="[houseInfo.coverUrl]"
              alt=""
            />
            <div class="info-desc">
              <div>
                <div class="label">房源编号:</div>
                <div class="value">
                  {{ houseInfo.codeDeal || formData.houseCode }}
                </div>
              </div>
              <div>
                <div class="label">小区名称:</div>
                <div class="value">
                  {{ houseInfo.nameVillage || formData.villageName }}
                </div>
              </div>
              <div>
                <div class="label">建筑面积:</div>
                <div class="value">
                  {{ houseInfo.buildArea || formData.buildArea }} m&sup2
                </div>
              </div>
              <div>
                <div class="label">户室:</div>
                <div class="value" v-if="houseInfo.id">
                  {{ houseInfo.toku }}
                </div>
                <div class="value" v-else>
                  {{ formData.numBedroom }}室 {{ formData.numLivingRoom }}厅
                  {{ formData.numRestRoom }}卫 {{ formData.numKitchen }}厨
                  {{ formData.numBalcony }}阳台
                </div>
              </div>
              <div>
                <div class="label">租金:</div>
                <div class="value">
                  {{ houseInfo.monthRent || formData.leaseAmount }} 元/月
                </div>
              </div>
            </div>
          </section>
        </div>
        <div class="passenger-info main-item">
          <header class="title">
            <div>客源信息</div>
            <el-button
              v-if="formData.guestId !== ''"
              link
              type="primary"
              @click="openPassengerDialog"
              >更换客源</el-button
            >
          </header>
          <section
            v-if="formData.guestId === ''"
            class="info-box empty"
            @click="openPassengerDialog"
          >
            <div class="empty-box">
              <div class="icon">+</div>
              <div>选择客源</div>
            </div>
          </section>
          <section v-else class="info-box">
            <div>
              <div class="label">客源编号</div>
              <div class="value">
                {{ passengerInfo.guestDetailId || formData.guestCode }}
              </div>
            </div>
            <div>
              <div class="label">客源姓名</div>
              <div class="value">
                {{ passengerInfo.guestName || formData.guestName }}
              </div>
            </div>
            <div>
              <div class="label">客源需求:</div>
              <div class="value">
                {{ passengerInfo.guestInfoDetail }}
              </div>
            </div>
          </section>
        </div>
        <el-form-item
          :rules="[
            {
              required: true,
              message: '为了办件人员方便随时沟通，请选择甲方联系经纪人',
              trigger: 'change',
            },
          ]"
          label="甲方经纪人"
          class="m-0 pt-42px ml-12px"
          prop="houseUserId"
        >
          <el-select
            v-model="formData.houseUserId"
            placeholder="请选择甲方联系经济人"
          >
            <el-option
              v-for="item in enumMap['brokerEnum']"
              :key="item.code"
              :value="item.code"
              :label="item.label"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="乙方经纪人"
          class="m-0 pt-42px"
          prop="guestUserId"
          :rules="[
            {
              required: true,
              message: '为了办件人员方便随时沟通，请选择乙方联系经纪人；',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formData.guestUserId"
            placeholder="请选择乙方联系经济人"
          >
            <el-option
              v-for="item in enumMap['brokerEnum']"
              :key="item.code"
              :value="item.code"
              :label="item.label"
            />
          </el-select>
        </el-form-item>
        <div class="line" />
        <header class="title">交易信息</header>
        <el-row class="full m-22px">
          <el-col :span="8">
            <el-form-item
              label="月租金额:"
              prop="leaseAmount"
              :rules="[
                {
                  required: true,
                  message: '请输入成交金额',
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                v-model="formData.leaseAmount"
                v-number
                class="w-full"
                placeholder="请输入成交金额"
              >
                <template #append>元/月</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="付款周期:"
              prop="payPeriod"
              :rules="[
                {
                  required: true,
                  message: '请选择付款周期',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formData.payPeriod"
                class="w-full"
                placeholder="请选择付款周期"
              >
                <el-option
                  v-for="item in enumMap['DealLeasePayPeriodEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" />
          <el-col :span="8">
            <el-form-item
              prop="leaseStartDate"
              label="租期开始:"
              :rules="[
                {
                  required: true,
                  message: '请选择租期开始',
                  trigger: 'change',
                },
              ]"
            >
              <el-date-picker
                class="w-full"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                format="YYYY-MM-DD HH:mm:ss"
                v-model="formData.leaseStartDate"
                placeholder="请选择租期开始日"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              prop="leaseFinishDate"
              label="租期结束:"
              :rules="[
                {
                  required: true,
                  message: '请选择租期结束',
                  trigger: 'change',
                },
              ]"
            >
              <div class="w-full flex">
                <el-date-picker
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  format="YYYY-MM-DD HH:mm:ss"
                  v-model="formData.leaseFinishDate"
                  class="w-full"
                  placeholder="请选择租期结束日"
                />
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </main>
    </el-form>
    <footer class="flex justify-end">
      <el-button>取 消</el-button>
      <el-button type="primary" @click="onSubmit">提 交</el-button>
    </footer>
    <ChooseHouse
      v-if="dialog['chooseHouse']"
      @close="closeHouse"
      @complete="(data) => houseComplete(closeHouse(data))"
    />
    <ChoosePassenger
      :needType="3"
      v-if="dialog['passenger']"
      @close="closePassenger"
      @complete="(data) => passengerComplete(closePassenger(data))"
    />
    <TradeCreateSuccess
      page-type="rentDeal"
      :row="dialog['row']"
      v-if="dialog['complete']"
    />
  </div>
</template>

<style lang="scss" scoped>
.box {
  padding: 36px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .main {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 6%;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #252525;
    .main-item {
      .title {
        font-size: 14px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1f2329;
        margin-bottom: 22px;
        display: flex;
        justify-content: space-between;
      }
      .info-box {
        // width: 550px;
        height: 152px;
        background: #f0f1f2;
        border: 1px solid #e4e7ec;
        &.empty {
          position: relative;
          cursor: pointer;
          user-select: none;
          .empty-box {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            height: 20px;
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            color: #b6babf;
            text-align: center;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            .icon {
              font-size: 40px;
            }
          }
        }
      }
      &.house-info {
        .info-box {
          display: flex;
          align-items: center;
          padding: 16px 0;
          gap: 24px;
          .house-pic {
            width: 160px;
            height: 120px;
            margin-left: 24px;
          }
          .info-desc {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            > div {
              display: flex;
              gap: 10px;
            }
          }
        }
      }
      &.passenger-info {
        .info-box {
          display: flex;
          gap: 12px;
          flex-direction: column;
          padding: 16px 32px;
          box-sizing: border-box;
          > div {
            display: flex;
            gap: 10px;
          }
        }
      }
    }
    .line {
      border-bottom: 1px dashed #dadee9;
      grid-column-start: 1;
      grid-column-end: 3;
      margin: 36px 0;
    }
    .title {
      grid-column-start: 1;
      grid-column-end: 3;
    }
    .full {
      grid-column-start: 1;
      grid-column-end: 3;
    }
  }
}
.rentTradeCreateBox {
  :deep(.el-input.el-date-editor) {
    display: flex !important;
    width: 100%;
  }
}
</style>

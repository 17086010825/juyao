<!--
 * @Description: 创建二手房交易
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-03 08:22:24
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 09:00:58

-->

<script setup lang="ts">
import ChoosePassenger from '../../components/ChoosePassenger.vue'
import ChooseHouse from './components/ChooseHouse/index.vue'
import { useCreateTrade } from './hook/useCreateTrade'
import { useDialog } from './hook/useDialog'
import { usePageEnum } from './hook/usePageEnum'
import TradeCreateSuccess from '@/views/trade/components/TradeCreateSuccess.vue'
const formRef = ref()
const {
  passengerVisible,
  closePassenger,
  openHouseDialog,
  chooseHouseVisible,
  closeHouse,
  openPassengerDialog,
  dialog,
  openDialog,
} = useDialog()
const {
  houseInfo,
  passengerInfo,
  formData,
  init,
  onSubmit,
  passengerComplete,
  houseComplete,
  onCancel,
} = useCreateTrade(formRef, openDialog)
const { enumMap, initEnum } = usePageEnum()

watch(
  () => formData.houseUserIdList,
  () => {
    formData.houseUserId =
      formData.houseUserIdList[formData.houseUserIdList.length - 1]
  },
  { deep: true },
)
watch(
  () => formData.guestUserIdList,
  () => {
    formData.guestUserId =
      formData.guestUserIdList[formData.guestUserIdList.length - 1]
  },
  { deep: true },
)
initEnum()
init()
</script>
<PeopleSearch v-model="formData.userIdList" ref="peopleSearchRef" />

<template>
  <div class="box">
    <el-form ref="formRef" :model="formData">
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
                <div class="value">{{ houseInfo.codeDeal }}</div>
              </div>
              <div>
                <div class="label">小区名称:</div>
                <div class="value">{{ houseInfo.nameVillage }}</div>
              </div>
              <div>
                <div class="label">建筑面积:</div>
                <div class="value">{{ houseInfo.buildArea }}</div>
              </div>
              <div>
                <div class="label">户室:</div>
                <div class="value">{{ houseInfo.toku }}</div>
              </div>
              <div>
                <div class="label">租金:</div>
                <div class="value">{{ houseInfo.toku }}</div>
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
              <div class="value">{{ passengerInfo.guestDetailId }}</div>
            </div>
            <div>
              <div class="label">客源姓名</div>
              <div class="value">{{ passengerInfo.guestName }}</div>
            </div>
            <div>
              <div class="label">客源需求:</div>
              <div class="value">{{ passengerInfo.guestInfoDetail }}</div>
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
          style="margin-top: 42px; margin-left: 12px"
          prop="houseUserIdList"
        >
          <InputBox
            :formData="formData"
            :idKey="'houseUserId'"
            type="peopleSearch"
          />
        </el-form-item>
        <el-form-item
          label="乙方经纪人"
          style="margin: 0; margin-top: 42px"
          prop="guestUserIdList"
          :rules="[
            {
              required: true,
              message: '为了办件人员方便随时沟通，请选择乙方联系经纪人；',
              trigger: 'change',
            },
          ]"
        >
          <InputBox
            style="margin-top: -16px"
            :formData="formData"
            :idKey="'guestUserId'"
            type="peopleSearch"
          />
        </el-form-item>
        <div class="line" />
        <header class="title">交易信息</header>
        <el-row class="full" style="margin: 22px">
          <el-col :span="8">
            <el-form-item
              label="成交金额:"
              prop="dealAmount"
              :rules="[
                {
                  required: true,
                  message: '请输入成交金额',
                  trigger: 'change',
                },
              ]"
            >
              <InputBox
                :formData="formData"
                idKey="dealAmount"
                placeholder="请输入成交金额"
              >
                <template #append> 万元 </template>
              </InputBox>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="付款方式:"
              prop="payMethod"
              :rules="[
                {
                  required: true,
                  message: '请选择付款方式',
                  trigger: 'change',
                },
              ]"
            >
              <InputBox
                :formData="formData"
                idKey="payMethod"
                type="select"
                placeholder="请选择付款方式"
                :options="enumMap['PayTypeEnum']"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              prop="isMortgageHouse"
              label="抵账房:"
              :rules="[
                { required: true, message: '请选择抵账房', trigger: 'change' },
              ]"
            >
              <InputBox
                :formData="formData"
                idKey="isMortgageHouse"
                type="radio"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </main>
    </el-form>
    <footer class="flex justify-end">
      <el-button @click="onCancel">取 消</el-button>
      <el-button type="primary" @click="onSubmit">提 交</el-button>
    </footer>
    <ChooseHouse
      v-if="chooseHouseVisible"
      @close="closeHouse"
      @complete="(data) => houseComplete(closeHouse(data))"
    />
    <ChoosePassenger
      v-if="passengerVisible"
      @close="closePassenger"
      @complete="(data) => passengerComplete(closePassenger(data))"
    />
    <TradeCreateSuccess
      pageType="secondHosueDeal"
      v-if="dialog['complete']"
      :row="dialog.row"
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
</style>

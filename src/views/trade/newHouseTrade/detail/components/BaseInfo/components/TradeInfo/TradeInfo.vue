<script setup lang="ts">
import useCloseTrade from '@/views/trade/hook/useCloseTrade'
import ConfirmationModalVue from '@/views/trade/newHouseTrade/detail/components/BaseInfo/components/TradeInfo/components/ConfirmationModal.vue'
import ApplyForAdvanceCommissionModalVue from '@/views/trade/newHouseTrade/detail/components/BaseInfo/components/TradeInfo/components/ApplyForAdvanceCommissionModal.vue'
import AdvanceCheckModalVue from '@/views/trade/newHouseTrade/detail/components/BaseInfo/components/TradeInfo/components/AdvanceCheckModal.vue'

import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import { closeNewHouseTrade } from '@/api/trade/newHouse/detail'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()

const { closeTrade } = useCloseTrade()

const ConfirmationModal = reactive({
  visible: false,
})
const ApplyForAdvanceCommissionModal = reactive({
  visible: false,
})

const AdvanceCheckModal = reactive({
  visible: false,
})
const handleCloseTrade = () => {
  closeTrade(() =>
    closeNewHouseTrade({
      id: infoStore.primaryId,
      version: infoStore.primaryInfo.version,
    }),
  )
}
</script>

<template>
  <div class="trade_info">
    <div class="main_info jy-flex-row">
      <div>
        <el-image
          :src="infoStore.primaryInfo.houseCover"
          style="width: 200px"
        />
      </div>

      <div :style="{ flex: 1, marginLeft: '24px' }">
        <div class="jy-justify-between header">
          <div class="jy-align-center">
            <div class="title">{{ infoStore.primaryInfo.villageName }}</div>
          </div>
          <div class="jy-align-center">
            <el-button
              v-if="infoStore.type === 'shop'"
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_apply]"
              color="#DAE5FF"
              style="color: var(--jy-color-blue)"
              @click="ApplyForAdvanceCommissionModal.visible = true"
            >
              申请垫佣
            </el-button>
            <div v-else class="jy-flex-row" style="margin-right: 12px">
              <el-button
                v-auth="[
                  infoStore.primaryInfo.butPcPerm,
                  PERM.deal_advance_confirm,
                ]"
                :color="infoStore.primaryInfo.saleStatus !== 1 ? '' : '#DAE5FF'"
                :style="
                  infoStore.primaryInfo.saleStatus !== 1
                    ? ''
                    : 'color: var(--jy-color-blue)'
                "
                :disabled="infoStore.primaryInfo.saleStatus !== 1"
                @click="ConfirmationModal.visible = true"
                >确认成销</el-button
              >
              <el-popover placement="right" :width="400" trigger="hover">
                <template #reference>
                  <IconifyIconOffline
                    icon="question-filled"
                    class="iconify-question"
                  />
                </template>
                <div>成销：开发商已经收到银行/购房客户的全款</div>
              </el-popover>
            </div>
            <el-button
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_close]"
              color="#FFD9DC"
              style="color: var(--jy-color-red)"
              @click="handleCloseTrade"
              >关闭交易</el-button
            >
          </div>
        </div>
        <div class="jy-justify-between">
          <div>
            <div class="jy-align-center info_item">
              <div>
                {{ infoStore.primaryInfo.numBedroom }}室
                {{ infoStore.primaryInfo.numLivingRoom }}厅
                {{ infoStore.primaryInfo.numKitchen }}厨
                {{ infoStore.primaryInfo.numRestRoom }}卫
                {{ infoStore.primaryInfo.numBalcony }}阳台
              </div>
              <div style="margin-left: 8px">
                {{ infoStore.primaryInfo.buildArea }}㎡
              </div>
            </div>
            <div class="jy-align-center info_item">
              <div>
                {{ infoStore.primaryInfo.tungName }}栋-{{
                  infoStore.primaryInfo.unitName
                }}单元-{{ infoStore.primaryInfo.houseName }}
              </div>
            </div>
            <div class="jy-align-center info_item">
              <div>{{ infoStore.primaryInfo.address }}</div>
            </div>
            <div class="jy-align-center info_item">
              <div>
                房屋用途:{{ infoStore.primaryInfo.purposeName }}
                <el-divider direction="vertical" />
                是否下预售证:{{
                  infoStore.primaryInfo.flagPresale ? '是' : '否'
                }}
              </div>
            </div>
          </div>
          <div>
            <div class="jy-align-center jy-justify-start info_item">
              <div>交易编号：</div>
              <span>{{ infoStore.primaryInfo.dealCode }}</span>
            </div>
            <div class="jy-align-center jy-justify-start info_item">
              <div>垫佣申请：</div>
              <span>{{ infoStore.primaryInfo.dealStatusName }}</span>
              <IconifyIconOffline
                icon="list"
                style="color: var(--jy-color-blue); cursor: pointer"
                @click="AdvanceCheckModal.visible = true"
              />
            </div>
            <div class="jy-align-center jy-justify-start info_item">
              <div>成销确认：</div>
              <span
                :style="
                  infoStore.primaryInfo.saleStatus === 2
                    ? {
                        color: 'var(--jy-color-blue)',
                      }
                    : {}
                "
                >{{ infoStore.primaryInfo.saleStatusName }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="sub_info">
      <el-row class="info_item">
        <el-col :span="8" class="jy-flex-row">
          <div class="key">认购人:</div>
          <div class="value">{{ infoStore.primaryInfo.depositUserName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">认购定金:</div>
          <div class="value">{{ infoStore.primaryInfo.depositPrice }}元</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">认购单价:</div>
          <div class="value">{{ infoStore.primaryInfo.price }}元/m²</div>
        </el-col>
      </el-row>
      <el-row class="info_item">
        <el-col :span="8" class="jy-flex-row">
          <div class="key">成交金额:</div>
          <div class="value">{{ infoStore.primaryInfo.totalPrice }}元</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">付款方式:</div>
          <div class="value">{{ infoStore.primaryInfo.paymentMethodName }}</div>
        </el-col>
      </el-row>
      <el-row class="info_item">
        <el-col :span="24" class="jy-flex-row">
          <div class="key">补充说明:</div>
          <div class="value">
            <el-tooltip placement="top">
              <template #content>
                {{ infoStore.primaryInfo.subscriptionRemark }}</template
              >
              <div>{{ infoStore.primaryInfo.subscriptionRemark }}</div>
            </el-tooltip>
          </div>
        </el-col>
      </el-row>
    </div>
    <ConfirmationModalVue
      :visible="ConfirmationModal.visible"
      @close="ConfirmationModal.visible = false"
      @refresh="infoStore.getInfo()"
    />
    <ApplyForAdvanceCommissionModalVue
      :visible="ApplyForAdvanceCommissionModal.visible"
      @close="ApplyForAdvanceCommissionModal.visible = false"
      @refresh="infoStore.getInfo()"
    />
    <AdvanceCheckModalVue
      :visible="AdvanceCheckModal.visible"
      @close="AdvanceCheckModal.visible = false"
    />
  </div>
</template>

<style lang="scss" scoped>
.trade_info {
  .main_info {
    border-bottom: 1px solid #dbdee9;
    padding: 24px 22px;

    .header {
      margin-bottom: 16px;

      .title {
        font-size: 22px;
        font-weight: 600;
        color: #1f2329;
      }

      .status_tag {
        position: relative;
        margin-left: 10px;
        width: 76px;
        height: 26px;
        background: var(--jy-color-blue);
        border-radius: 2px;
        font-size: 12px;
        font-weight: 500;
        color: #ffffff;
        padding-left: 22px;

        cursor: pointer;

        &::before {
          content: '';
          position: absolute;
          width: 6px;
          height: 6px;
          background: #ffffff;
          border-radius: 180px;
          left: 12px;
        }
      }

      .iconify-question {
        color: #ff9800;
        font-size: 1rem;
        position: relative;
        top: -8px;
        left: 2px;
      }
    }

    .info_item {
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;

      .link {
        margin-left: 16px;
      }
    }
  }

  .sub_info {
    padding: 8px 22px;
    padding-bottom: 30px;

    .info_item {
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;

      .key {
        font-size: 14px;
        font-weight: 400;
        color: #989ea6;
      }

      .value {
        font-size: 14px;
        font-weight: 400;
        color: #1f2329;
        margin-left: 14px;
      }

      .link {
        margin-left: 16px;
      }
    }
  }
}
</style>

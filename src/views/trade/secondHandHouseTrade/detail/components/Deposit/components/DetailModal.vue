<!--
 * @Author: bowen
 * @Date: 2023-02-11 09:54:03
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-13 14:10:22
 * @Description: 卡片详情
-->
<script setup lang="ts">
import { previewDepositHoldingSnapshot } from '@/api/trade/secondHand/detail/deposit'
import { PERM } from '@/directives/permission/Perm'

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  data: Object as PropType<any>,
  dataDetail: Object as PropType<any>,
})
const emits = defineEmits([
  'close',
  'print',
  'edit',
  'withdrawn',
  'repealed',
  'upload',
])
const info = ref({})

watch(
  () => props.data,
  async (data) => {
    console.log('🚀 ~ file: DetailModal.vue:23 ~ id:', data)
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    class="depositDetail"
    :title="title"
    :show-close="false"
    @close="emits('close')"
  >
    <div class="card">
      <div class="card_header jy-align-center jy-justify-between" :class="type">
        <div class="card_header_title">
          {{ data.voucherTypeName }}据编号：{{ data.voucherCode }}
        </div>
        <div class="card_header_tag tag">{{ data.voucherStatusName }}</div>
      </div>
      <!-- 保管单 -->
      <template v-if="data.voucherType === 1">
        <div class="amount">
          定金：{{ data.depositDetailVO.depositAmount }}元
        </div>
        <div class="divider" />
        <div class="content">
          <el-row class="row">
            <el-col :span="12" class="jy-align-center">
              <div class="key">交款人姓名:</div>
              <div class="value">{{ data.depositDetailVO.name }}</div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">结算方式:</div>
              <div class="value">
                {{ data.depositDetailVO.collectPayMethodName }}
              </div>
            </el-col>
          </el-row>
          <el-row class="row">
            <el-col :span="12" class="jy-align-center">
              <div class="key">流水号:</div>
              <div class="value">{{ data.depositDetailVO.voucherWater }}</div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">收款银行:</div>
              <div class="value">{{ data.depositDetailVO.bankInfo }}</div>
            </el-col>
          </el-row>
          <el-row class="row">
            <el-col :span="24" class="jy-flex-row">
              <div class="key">备注:</div>
              <div class="value">
                {{ data.depositDetailVO.remark }}
              </div>
            </el-col>
          </el-row>
          <el-row class="row">
            <el-col :span="12" class="jy-align-center">
              <div class="key">制单人:</div>
              <div class="value">{{ data.depositDetailVO.makerUserName }}</div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">单据日期:</div>
              <div class="value">{{ data.depositDetailVO.makerDate }}</div>
            </el-col>
          </el-row>
        </div>
      </template>
      <!-- 返还单 -->
      <template v-else>
        <div class="amount">
          总计：{{ data.depositReturnDetailVO.allAmount }}元
        </div>
        <div class="divider" />
        <div class="content">
          <el-table :data="data.depositReturnDetailVO.details">
            <el-table-column prop="voucherCode" label="定金保管单号" />
            <el-table-column prop="depositAmount" label="返还金额(元)" />
          </el-table>
          <el-row class="row">
            <el-col :span="12" class="jy-align-center">
              <div class="key">返还方:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.returnSquareName }}
              </div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">返还类型:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.depositReturnTypeName }}
              </div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">收款人姓名:</div>
              <div class="value">{{ data.depositReturnDetailVO?.name }}</div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">收款银行:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.bankInfo }}
              </div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">收款卡号:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.bankCardNum }}
              </div>
            </el-col>
            <el-col :span="24" class="jy-flex-row">
              <div class="key">备注:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.remark }}
              </div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">制单人:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.makerUserName }}
              </div>
            </el-col>
            <el-col :span="12" class="jy-align-center">
              <div class="key">单据日期:</div>
              <div class="value">
                {{ data.depositReturnDetailVO?.makerDate }}
              </div>
            </el-col>
            <el-col
              v-if="data.depositReturnDetailVO.files"
              :span="24"
              class="jy-flex-row"
            >
              <div class="key">证明材料:</div>
              <div class="value">
                <el-image
                  v-for="url in data.depositReturnDetailVO.fileUrls"
                  :key="url"
                  class="img"
                  :src="url"
                />
              </div>
            </el-col>
          </el-row>
        </div>
      </template>
      <div class="btns jy-justify-end">
        <el-button
          v-auth="[data.butPcPerm, PERM.VOUCHER_PRINT]"
          color="#3370ff"
          plain
          @click="emits('print')"
          >打印单据</el-button
        >
        <!-- TODO: 待对接 -->
        <el-button
          v-auth="[data.butPcPerm, PERM.VOUCHER_UPLOAD]"
          v-if="data.voucherType !== 1"
          color="#3370ff"
          @click="emits('upload')"
          >上传材料</el-button
        >
        <el-button
          v-auth="[data.butPcPerm, PERM.VOUCHER_UPDATE]"
          color="#3370ff"
          @click="emits('edit')"
          >修 改</el-button
        >
        <el-button
          v-auth="[data.butPcPerm, PERM.VOUCHER_RETRACT]"
          color="#fc9324"
          style="color: #fff"
          @click="emits('withdrawn')"
          >撤 回</el-button
        >
        <el-button
          v-auth="[data.butPcPerm, PERM.VOUCHER_TO_VOID]"
          color="#fc3d4b"
          @click="emits('repealed')"
          >作 废</el-button
        >
      </div>
    </div>
  </el-dialog>
</template>

<style lang="scss" scoped>
.card {
  width: 100%;
  min-width: 450px;
  // height: 382px;
  background: #ffffff;
  border-radius: 5px;
  margin-bottom: 24px;
  &_header {
    width: 100%;
    height: 58px;
    margin-top: 22px;
    background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
    color: #3370ff;
    &_title {
      font-size: 16px;
      font-weight: 600;
      margin-left: 16px;
    }
    &_tag {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 70px;
      height: 30px;
      font-size: 14px;
      font-weight: 400;
      margin-right: 27px;
      background: rgba(51, 112, 255, 0.1);
      color: #3370ff;
    }
  }
  .amount {
    font-size: 14px;
    font-weight: 400;
    color: #1f2329;
    margin: 16px 21px;
  }
  .divider {
    // width: 525px;
    height: 1px;
    border: 1px dashed #dbdee9;
  }
  .content {
    font-size: 14px;
    padding: 16px 21px;
    .row {
      margin-top: 12px;
      .key {
        white-space: nowrap;
        color: #c3ccd9;
        margin-right: 6px;
        margin-bottom: 12px;
      }
      .value {
        color: #1f2329;
        margin-bottom: 12px;
        .img {
          width: 100px;
          height: 100px;
          margin-left: 6px;
          margin-bottom: 6px;
        }
      }
    }
  }
  .btns {
    margin-right: 28px;
  }
}
</style>

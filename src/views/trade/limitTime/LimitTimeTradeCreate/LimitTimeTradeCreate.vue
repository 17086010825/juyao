<!--
 * @Description: 创建限时闪卖交易
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 09:47:12
-->
<script setup lang="ts">
import {
  tradeLimitSave,
  dealLimitFlashInfoQuerySecondVO,
  tradeLimitQueryEditDealDetail,
  tradeLimitQueryUpdate,
} from '@/api/trade/limit/index'
import useDialog from '@/hook/useDialog'
import { getTreeNodePath } from '@/utils/utils'
import TradeCreateSuccess from '@/views/trade/components/TradeCreateSuccess.vue'
import { useRouter } from 'vue-router'
import ChooseHouse from './components/ChooseHouse/index.vue'
const { dialog, openDialog, closeDialog } = useDialog()
const query = useRouter().currentRoute.value.query
// 页面类型
const pageType: 'new' | 'edit' = (query.type as any) ?? 'new'

// 房源id
const houseId = query.houseId
// 交易id
const dealId = query.id

const formRef = ref()
const formData = reactive({
  id: '',
  secondId: '',
  dealAccendantUserIdList: [],
  dealAccendantUserId: '',
  dealPrice: '',
  businessUserIdList: [],
  businessUserId: '',
  sellStartDate: '',
  sellEndDate: '',
  flagOtherSee: '',
  remark: '',
})
const houseInfo = reactive({
  secondId: '',
  coverUrl: '',
  secondCode: '',
  villageName: '',
  buildArea: '',
  numBedroom: '',
  numLivingRoom: '',
  numKitchen: '',
  numRestRoom: '',
  numBalcony: '',
  floor: '',
  maxFloor: '',
  purpose: '',
  canWrite: houseId === undefined,
})

watch(
  () => formData.dealAccendantUserIdList,
  () => {
    formData.dealAccendantUserId =
      formData.dealAccendantUserIdList[
        formData.dealAccendantUserIdList.length - 1
      ]
  },
  { deep: true },
)
watch(
  () => formData.businessUserIdList,
  () => {
    formData.businessUserId =
      formData.businessUserIdList[formData.businessUserIdList.length - 1]
  },
  { deep: true },
)
const router = useRouter()
function onClose() {
  router.back()
}
function chooseHouse(data) {
  Object.assign(houseInfo, data)
  Object.assign(formData, data)
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return
    const api = pageType === 'new' ? tradeLimitSave : tradeLimitQueryUpdate
    api(formData).then((res: any) => {
      openDialog('complete', {
        id: res.data?.id,
        dealCode: res.data?.code,
      })
    })
  })
}
async function init() {
  if (houseId) {
    const res: any = await dealLimitFlashInfoQuerySecondVO({
      secondId: houseId,
    })
    Object.assign(houseInfo, res.data)
  }
  if (pageType === 'edit') {
    const res: any = await tradeLimitQueryEditDealDetail({ id: dealId })
    Object.assign(formData, res.data)
    Object.assign(houseInfo, res.data)
    houseInfo.secondId = 'xxx'
    houseInfo.canWrite = false
  }
}
// 人员回显
const handlePeopleSearchReady = (tree) => {
  formData.dealAccendantUserIdList = getTreeNodePath(
    tree,
    formData.dealAccendantUserId,
    'id',
  )
}

// 前端根据codeVillage回显默认小区
const handlePeopleSearchReady2 = (tree) => {
  formData.businessUserIdList = getTreeNodePath(
    tree,
    formData.businessUserId,
    'id',
  )
}

function openHouseDialog() {
  openDialog('chooseHouse')
}
onMounted(() => {
  init()
})
</script>
<template>
  <div class="limitTimeTradeCreate">
    <el-form ref="formRef" label-width="100px" :model="formData">
      <div class="house-info main-item">
        <header class="title">
          <div>房源信息</div>
          <el-button
            v-if="houseInfo.canWrite"
            link
            type="primary"
            @click="openHouseDialog"
            >更换房源</el-button
          >
        </header>
        <section
          v-if="!houseInfo.secondId"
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
              <div class="value">{{ houseInfo.secondCode }}</div>
            </div>
            <div>
              <div class="label">小区名称:</div>
              <div class="value">
                {{ houseInfo.villageName || houseInfo.nameVillage }}
              </div>
            </div>
            <div>
              <div class="label">建筑面积:</div>
              <div class="value">{{ houseInfo.buildArea }}</div>
            </div>
            <div>
              <div class="label">户室:</div>
              <div class="value" v-if="pageType === 'new'">
                {{ houseInfo.numBedroom }}室{{ houseInfo.numLivingRoom }}厅{{
                  houseInfo.numKitchen
                }}厨{{ houseInfo.numRestRoom }}卫 {{ houseInfo.numBalcony }}阳台
              </div>
              <div v-else>
                {{ houseInfo.num }}
              </div>
            </div>
            <div>
              <div class="label">楼层:</div>
              <div class="value" v-if="pageType === 'new'">
                {{ houseInfo.floor }}/{{ houseInfo.maxFloor }}
              </div>
              <div v-else>
                {{ houseInfo.floorName }}
              </div>
              <div class="label">房屋用途:</div>
              <div class="value">{{ houseInfo.purposeName }}</div>
            </div>
          </div>
        </section>
        <section class="maintain-per pt-20px mt-10px pr-10px mb-10px">
          <el-form-item
            label="维护人"
            prop="dealAccendantUserIdList"
            :rules="[
              { message: '请选择维护人', trigger: 'change', required: true },
            ]"
          >
            <PeopleSearch
              v-if="pageType === 'new' || formData.id"
              v-model="formData.dealAccendantUserIdList"
              class="w-0 flex-grow"
              placeholder="请选择"
              :is-init-test="true"
              @ready="handlePeopleSearchReady"
            />
          </el-form-item>
        </section>
      </div>

      <div class="mb-20px mt-10px gray">
        注:转入限时闪卖，房源的维护人将被选择的维护人替换
      </div>
      <div class="line" />
      <header class="title mb-20px">
        <div>交易信息</div>
      </header>
      <el-row :gutter="30">
        <el-col :span="8">
          <el-form-item
            prop="dealPrice"
            :rules="[
              { message: '请填写成交金额', trigger: 'blur', required: true },
            ]"
            label="成交金额"
          >
            <el-input
              v-model="formData.dealPrice"
              v-number="2"
              placeholder="请填写成交金额"
            >
              <template #append>万</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="业务人员"
            prop="businessUserIdList"
            :rules="[
              { message: '请选择业务人员', trigger: 'change', required: true },
            ]"
          >
            <PeopleSearch
              v-if="pageType === 'new' || formData.id"
              v-model="formData.businessUserIdList"
              @ready="handlePeopleSearchReady2"
              :is-init-test="true"
              placeholder="请选择业务人员"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="销售开始时间" prop="sellStartDate">
            <el-date-picker
              v-model="formData.sellStartDate"
              type="date"
              placeholder="（非必填）请选择销售开始时间"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="销售结束时间" prop="sellEndDate">
            <el-date-picker
              v-model="formData.sellEndDate"
              type="date"
              placeholder="（非必填）请选择销售结束时间"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item
            label="显示房源"
            prop="flagOtherSee"
            :rules="[{ message: '请选择', trigger: 'blur', required: true }]"
          >
            <el-switch
              :active-value="1"
              :inactive-value="0"
              v-model="formData.flagOtherSee"
              class="mr-10px"
            />
            <span class="gray">
              *开启后，在限时闪卖包销期间其他经纪人将看不到此房源</span
            >
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="formData.remark"
              v-number
              type="textarea"
              :maxlength="200"
              rows="4"
              placeholder="（非必填）请填写备注"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <footer class="footer flex justify-end">
      <el-button type="" @click="onClose">取 消</el-button>
      <el-button type="primary" @click="onComplete">提 交</el-button>
    </footer>
    <ChooseHouse
      v-if="dialog['chooseHouse']"
      @close="closeDialog('chooseHouse')"
      @complete="chooseHouse"
    />
    <TradeCreateSuccess   page-type="limitDeal" :row="dialog['row']" v-if="dialog['complete']" />
  </div>
</template>

<style scoped lang="scss">
.limitTimeTradeCreate {
  background-color: #fff;
  padding: 30px 40px;
}

.main-item {
  width: 50%;
  margin-bottom: 20px;
  .title {
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #1f2329;
    margin-bottom: 22px;
    display: flex;
    justify-content: space-between;
  }
  .maintain-per {
    background: #f0f1f2;
    border: 1px solid #e4e7ec;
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
.limitTimeTradeCreate {
  :deep(.el-input.el-date-editor) {
    display: flex !important;
    width: 100%;
  }
}
.line {
  border-bottom: 1px dashed #dadee9;
  margin-bottom: 36px;
}
.gray {
  color: #9a9a9a;
}
</style>

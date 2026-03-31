<!--
 * @Description: 基础配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-17 16:23:29
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 14:54:44
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import useBaseConfig from '@/views/backmanagement/config/base/hook/useBaseConfig'
import SecondAssetsConfigDialog from '@/views/backmanagement/config/base/dialog/SecondAssetsConfigDialog.vue'
import SecondAuditConfigDialog from '@/views/backmanagement/config/base/dialog/SecondAuditConfigDialog.vue'
import SecondBargainConfigDialog from '@/views/backmanagement/config/base/dialog/SecondBargainConfigDialog.vue'
import GuestPartnersDialog from '@/views/backmanagement/config/base/dialog/GuestPartnersDialog.vue'
import SecondHouseEntryFailedDialog from '@/views/backmanagement/config/base/dialog/SecondHouseEntryFailedDialog.vue'
import SecondHouseReviewedDialog from '@/views/backmanagement/config/base/dialog/SecondHouseReviewedDialog.vue'
import SecondHouseTellHiddenDialog from '@/views/backmanagement/config/base/dialog/SecondHouseTellHiddenDialog.vue'
import SecondHouseFollowDialog from '@/views/backmanagement/config/base/dialog/SecondHouseFollowDialog.vue'
import SecondHouseTaobaoDialog from '@/views/backmanagement/config/base/dialog/SecondHouseTaobaoDialog.vue'
import SecondHouseOpeningDialog from '@/views/backmanagement/config/base/dialog/SecondHouseOpeningDialog.vue'
import SecondHouseSeeDialog from '@/views/backmanagement/config/base/dialog/SecondHouseSeeDialog.vue'
import SecondHousePhoneDialog from '@/views/backmanagement/config/base/dialog/SecondHousePhoneDialog.vue'
import SecondHouseSealingDialog from '@/views/backmanagement/config/base/dialog/SecondHouseSealingDialog.vue'
import SecondHouseRevokeDialog from '@/views/backmanagement/config/base/dialog/SecondHouseRevokeDialog.vue'
import SecondHouseTopDialog from '@/views/backmanagement/config/base/dialog/SecondHouseTopDialog.vue'
import SecondHouseFlashTimeDialog from '@/views/backmanagement/config/base/dialog/SecondHouseFlashTimeDialog.vue'
import SecondHouseFalltaobaoDialog from '@/views/backmanagement/config/base/dialog/SecondHouseFalltaobaoDialog.vue'
import SecondHouseImagePositionDialog from '@/views/backmanagement/config/base/dialog/SecondHouseImagePositionDialog.vue'
import SecondHousecleanTaobaoDialog from '@/views/backmanagement/config/base/dialog/SecondHousecleanTaobaoDialog.vue'
// 租赁房源
import RentHouseAssetsConfigDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseAssetsConfigDialog.vue'
import RentHouseAuditConfigDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseAuditConfigDialog.vue'
import RentHouseEntryFailedDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseEntryFailedDialog.vue'
import RentHouseReviewedDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseReviewedDialog.vue'
import RentHouseTellHiddenDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseTellHiddenDialog.vue'
import RentHouseFollowDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseFollowDialog.vue'
import RentHouseTaobaoDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseTaobaoDialog.vue'
import RentHouseOpeningDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseOpeningDialog.vue'
import RentHouseSeeDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseSeeDialog.vue'
import RentHousePhoneDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHousePhoneDialog.vue'
import RentHouseSealingDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseSealingDialog.vue'
import RentHouseRevokeDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseRevokeDialog.vue'
import RentHouseTopDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseTopDialog.vue'
import RentHouseFalltaobaoDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseFalltaobaoDialog.vue'
import RentHouseImagePositionDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseImagePositionDialog.vue'
import RentHouseCleanTaobaoDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseCleanTaobaoDialog.vue'
import RentHouseMyRentDialog from '@/views/backmanagement/config/base/dialog/rentHouse/RentHouseMyRentDialog.vue'

// 二手交易
import DealHightCostDialog from '@/views/backmanagement/config/base/dialog/trade/secondHand/DealHightCostDialog.vue'
import RepayDebt from '@/views/backmanagement/config/base/dialog/trade/secondHand/RepayDebt.vue'
import SharingRuleDialog from '@/views/backmanagement/config/base/dialog/trade/secondHand/SharingRuleDialog.vue'
import ShareProportionDialog from '@/views/backmanagement/config/base/dialog/trade/secondHand/ShareProportionDialog.vue'
import AgreementTypeDialog from '@/views/backmanagement/config/base/dialog/trade/secondHand/AgreementTypeDialog.vue'
import SchoolCollageDialog from '@/views/backmanagement/config/base/dialog/school/SchoolCollageDialog.vue'
import BackgroundManagePrecisionDialog from '@/views/backmanagement/config/base/dialog/BackgroundManagePrecisionDialog.vue'
import GuestTaobaoPondDialog from '@/views/backmanagement/config/base/dialog/GuestTaobaoPondDialog.vue'
import GuestInvalidPondDialog from '@/views/backmanagement/config/base/dialog/GuestInvalidPondDialog.vue'
// 辅助模块

import NoticeDialog from '@/views/backmanagement/config/base/dialog/NoticeDialog.vue'

import useDialog from '@/hook/useDialog'
import { http } from '@/utils/http'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  enumMap,
  configState,
  initEnums,
  configMap,
  setMaxHeight,
  getList,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
} = useBaseConfig()

const handleSubmitConfigDialog = (dialogName: string) => {
  closeDialog(dialogName)
  getList()
}

const init = () => {
  initEnums()
  getList()
}

init()
const configInit = async () => {
  await http.post('/adminBasicConfigs/init')
  ElMessage.success('操作成功!')
  getList()
}
</script>

<template>
  <div class="config-base-container">
    <TableBox
      :total="configState.total"
      :current="configState.search.current"
      :size="configState.search.size"
      content-padding="0"
      :show-setting="false"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-name="初始化"
          add-perm-name="unlimited"
          @add="configInit"
          @search="handleSearch"
          @reset="handleReset"
        >
          <template #show>
            <QueryItem label="模块">
              <el-select
                v-model="configState.search.module"
                placeholder="请选择"
                filterable
                class="jy-el-select"
                @change="handleSearch"
              >
                <el-option
                  v-for="item in enumMap['ModuleConfigTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="关键字">
              <el-input
                v-model.trim="configState.search.content"
                placeholder="关键字模糊搜索"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="configState.tableData"
        :max-height="configState.maxHeight"
      >
        <el-table-column prop="moduleName" label="模块" :min-width="100" />
        <el-table-column prop="typeName" label="配置内容" :min-width="160" />
        <el-table-column prop="updateByName" label="操作人" :min-width="100" />
        <el-table-column prop="updateTime" label="操作时间" :min-width="120" />
        <el-table-column
          label="操作"
          min-width="60"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.configure]"
              link
              type="primary"
              @click="openDialog(`${configMap[row.type]}`, row)"
              >配置</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 二手-议价配置 -->
    <SecondBargainConfigDialog
      v-if="dialog[`SecondBargainConfigDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondBargainConfigDialog')"
      @submit="handleSubmitConfigDialog('SecondBargainConfigDialog')"
    />

    <!-- 客源-合作客 -->
    <GuestPartnersDialog
      v-if="dialog[`GuestPartnersDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('GuestPartnersDialog')"
      @submit="handleSubmitConfigDialog('GuestPartnersDialog')"
    />
    <!--  -->
    <!-- 二手-审批配置 -->
    <SecondAuditConfigDialog
      v-if="dialog[`SecondAuditConfigDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondAuditConfigDialog')"
      @submit="handleSubmitConfigDialog('SecondAuditConfigDialog')"
    />
    <!-- 二手-房源录入失败 -->
    <SecondHouseEntryFailedDialog
      v-if="dialog[`SecondHouseEntryFailedDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseEntryFailedDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseEntryFailedDialog')"
    />

    <!-- 二手-待审核房源限制 -->
    <SecondHouseReviewedDialog
      v-if="dialog[`SecondHouseReviewedDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseReviewedDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseReviewedDialog')"
    />

    <!-- 二手-设置隐号通话 -->
    <SecondHouseTellHiddenDialog
      v-if="dialog[`SecondHouseTellHiddenDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseTellHiddenDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseTellHiddenDialog')"
    />
    <!-- 二手-资源配置 -->
    <SecondAssetsConfigDialog
      v-if="dialog[`SecondAssetsConfigDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondAssetsConfigDialog')"
      @submit="handleSubmitConfigDialog('SecondAssetsConfigDialog')"
    />
    <!-- 二手-跟进 -->
    <SecondHouseFollowDialog
      v-if="dialog[`SecondHouseFollowDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseFollowDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseFollowDialog')"
    />

    <!-- 二手-淘宝量 -->
    <SecondHouseTaobaoDialog
      v-if="dialog[`SecondHouseTaobaoDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseTaobaoDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseTaobaoDialog')"
    />

    <!-- 二手-开盘量 -->
    <SecondHouseOpeningDialog
      v-if="dialog[`SecondHouseOpeningDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseOpeningDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseOpeningDialog')"
    />

    <!-- 二手-查看关键信息 -->
    <SecondHouseSeeDialog
      v-if="dialog[`SecondHouseSeeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseSeeDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseSeeDialog')"
    />

    <!-- 二手-可拨打电话限制 -->
    <SecondHousePhoneDialog
      v-if="dialog[`SecondHousePhoneDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHousePhoneDialog')"
      @submit="handleSubmitConfigDialog('SecondHousePhoneDialog')"
    />

    <!-- 二手-封盘 -->
    <SecondHouseSealingDialog
      v-if="dialog[`SecondHouseSealingDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseSealingDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseSealingDialog')"
    />

    <!-- 二手-通知撤单 -->
    <SecondHouseRevokeDialog
      v-if="dialog[`SecondHouseRevokeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseRevokeDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseRevokeDialog')"
    />

    <!-- 二手-置顶 -->
    <SecondHouseTopDialog
      v-if="dialog[`SecondHouseTopDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseTopDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseTopDialog')"
    />
    <!-- 二手-淘宝池 -->
    <SecondHouseFalltaobaoDialog
      v-if="dialog[`SecondHouseFalltaobaoDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseFalltaobaoDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseFalltaobaoDialog')"
    />

    <!-- 二手-淘宝池自动清理 -->
    <SecondHousecleanTaobaoDialog
      v-if="dialog[`SecondHousecleanTaobaoDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHousecleanTaobaoDialog')"
      @submit="handleSubmitConfigDialog('SecondHousecleanTaobaoDialog')"
    />
    <!-- 二手-房屋图片定位配置 -->
    <SecondHouseImagePositionDialog
      v-if="dialog[`SecondHouseImagePositionDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseImagePositionDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseImagePositionDialog')"
    />

    <!-- 二手-门店精耕小区 -->
    <BackgroundManagePrecisionDialog
      v-if="dialog[`BackgroundManagePrecisionDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('BackgroundManagePrecisionDialog')"
      @submit="handleSubmitConfigDialog('BackgroundManagePrecisionDialog')"
    />

    <!-- 二手-限时/闪卖 -->
    <SecondHouseFlashTimeDialog
      v-if="dialog[`SecondHouseFlashTimeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SecondHouseFlashTimeDialog')"
      @submit="handleSubmitConfigDialog('SecondHouseFlashTimeDialog')"
    />

    <!-- 商学院-手动开启维护 -->
    <SchoolCollageDialog
      v-if="dialog[`SchoolCollageDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SchoolCollageDialog')"
      @submit="handleSubmitConfigDialog('SchoolCollageDialog')"
    />

    <!-- 客源-淘宝池 -->
    <GuestTaobaoPondDialog
      v-if="dialog[`GuestTaobaoPondDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('GuestTaobaoPondDialog')"
      @submit="handleSubmitConfigDialog('GuestTaobaoPondDialog')"
    />

    <!-- 客源-无效池 -->
    <GuestInvalidPondDialog
      v-if="dialog[`GuestInvalidPondDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('GuestInvalidPondDialog')"
      @submit="handleSubmitConfigDialog('GuestInvalidPondDialog')"
    />

    <!-- 租赁 -->
    <!-- 租赁-审批配置 -->
    <RentHouseAuditConfigDialog
      v-if="dialog[`RentHouseAuditConfigDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseAuditConfigDialog')"
      @submit="handleSubmitConfigDialog('RentHouseAuditConfigDialog')"
    />
    <!-- 租赁-房源录入失败 -->
    <RentHouseEntryFailedDialog
      v-if="dialog[`RentHouseEntryFailedDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseEntryFailedDialog')"
      @submit="handleSubmitConfigDialog('RentHouseEntryFailedDialog')"
    />

    <!-- 租赁-待审核房源限制 -->
    <RentHouseReviewedDialog
      v-if="dialog[`RentHouseReviewedDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseReviewedDialog')"
      @submit="handleSubmitConfigDialog('RentHouseReviewedDialog')"
    />

    <!-- 租赁-设置隐号通话 -->
    <RentHouseTellHiddenDialog
      v-if="dialog[`RentHouseTellHiddenDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseTellHiddenDialog')"
      @submit="handleSubmitConfigDialog('RentHouseTellHiddenDialog')"
    />
    <!-- 租赁-资源配置 -->
    <RentHouseAssetsConfigDialog
      v-if="dialog[`RentHouseAssetsConfigDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseAssetsConfigDialog')"
      @submit="handleSubmitConfigDialog('RentHouseAssetsConfigDialog')"
    />
    <!-- 租赁-跟进 -->
    <RentHouseFollowDialog
      v-if="dialog[`RentHouseFollowDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseFollowDialog')"
      @submit="handleSubmitConfigDialog('RentHouseFollowDialog')"
    />

    <!-- 租赁-淘宝量 -->
    <RentHouseTaobaoDialog
      v-if="dialog[`RentHouseTaobaoDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseTaobaoDialog')"
      @submit="handleSubmitConfigDialog('RentHouseTaobaoDialog')"
    />

    <!-- 租赁-开盘量 -->
    <RentHouseOpeningDialog
      v-if="dialog[`RentHouseOpeningDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseOpeningDialog')"
      @submit="handleSubmitConfigDialog('RentHouseOpeningDialog')"
    />

    <!-- 租赁-查看关键信息 -->
    <RentHouseSeeDialog
      v-if="dialog[`RentHouseSeeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseSeeDialog')"
      @submit="handleSubmitConfigDialog('RentHouseSeeDialog')"
    />

    <!-- 租赁-可拨打电话限制 -->
    <RentHousePhoneDialog
      v-if="dialog[`RentHousePhoneDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHousePhoneDialog')"
      @submit="handleSubmitConfigDialog('RentHousePhoneDialog')"
    />

    <!-- 租赁-封盘 -->
    <RentHouseSealingDialog
      v-if="dialog[`RentHouseSealingDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseSealingDialog')"
      @submit="handleSubmitConfigDialog('RentHouseSealingDialog')"
    />

    <!-- 租赁-通知撤单 -->
    <RentHouseRevokeDialog
      v-if="dialog[`RentHouseRevokeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseRevokeDialog')"
      @submit="handleSubmitConfigDialog('RentHouseRevokeDialog')"
    />

    <!-- 租赁-置顶 -->
    <RentHouseTopDialog
      v-if="dialog[`RentHouseTopDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseTopDialog')"
      @submit="handleSubmitConfigDialog('RentHouseTopDialog')"
    />
    <!-- 租赁-淘宝池 -->
    <RentHouseFalltaobaoDialog
      v-if="dialog[`RentHouseFalltaobaoDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseFalltaobaoDialog')"
      @submit="handleSubmitConfigDialog('RentHouseFalltaobaoDialog')"
    />

    <!-- 租赁-淘宝池自动清理 -->
    <RentHouseCleanTaobaoDialog
      v-if="dialog[`RentHouseCleanTaobaoDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseCleanTaobaoDialog')"
      @submit="handleSubmitConfigDialog('RentHouseCleanTaobaoDialog')"
    />
    <!-- 租赁-房屋图片定位配置 -->
    <RentHouseImagePositionDialog
      v-if="dialog[`RentHouseImagePositionDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseImagePositionDialog')"
      @submit="handleSubmitConfigDialog('RentHouseImagePositionDialog')"
    />

    <!-- 租赁-设置我租房源关键信息配置 -->
    <RentHouseMyRentDialog
      v-if="dialog[`RentHouseMyRentDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RentHouseMyRentDialog')"
      @submit="handleSubmitConfigDialog('RentHouseMyRentDialog')"
    />

    <!-- 二手交易-中介费最高可收入限制 -->
    <DealHightCostDialog
      v-if="dialog[`DealHightCostDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('DealHightCostDialog')"
      @submit="handleSubmitConfigDialog('DealHightCostDialog')"
    >
    </DealHightCostDialog>
    <!-- 二手交易-抵账房 -->
    <RepayDebt
      v-if="dialog[`RepayDebt`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('RepayDebt')"
      @submit="handleSubmitConfigDialog('RepayDebt')"
    >
    </RepayDebt>
    <!-- 二手交易-设置分成规则说明 TODO:未设置type-->
    <SharingRuleDialog
      v-if="dialog[`SharingRuleDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('SharingRuleDialog')"
      @submit="handleSubmitConfigDialog('SharingRuleDialog')"
    >
    </SharingRuleDialog>
    <!-- 二手交易-默认分成比例-->
    <ShareProportionDialog
      v-if="dialog[`ShareProportionDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('ShareProportionDialog')"
      @submit="handleSubmitConfigDialog('ShareProportionDialog')"
    >
    </ShareProportionDialog>
    <!-- 二手交易-合同起草方式-->
    <AgreementTypeDialog
      v-if="dialog[`AgreementTypeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('AgreementTypeDialog')"
      @submit="handleSubmitConfigDialog('AgreementTypeDialog')"
    >
    </AgreementTypeDialog>
    <NoticeDialog
      v-if="dialog[`NoticeDialog`]"
      :module-type="dialog.row.type"
      :list-id="dialog.row.id"
      @close="closeDialog('NoticeDialog')"
      @submit="handleSubmitConfigDialog('NoticeDialog')"
    />
  </div>
</template>

<style lang="scss" scoped></style>

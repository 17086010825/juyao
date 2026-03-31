<!--
 * @Author: bowen
 * @Date: 2022-09-21 16:49:09
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-22 13:10:45
 * @Description: 详情
-->
<script setup lang="ts">
import TextItem from '@/components/TextItem/TextItem.vue'
import TitleBar from '@/components/TitleBar/blue.vue'
import * as api from '@/api/bond'
import { ElMessage } from 'element-plus'
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    required: true,
  },
  data: {
    type: String,
    required: true,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'after-modal-submit'])

const loading = ref(false)
const summaryList = ref([])
const baseData: any = ref({})
const listLoading = ref(false)
const loadingExport = ref(false)

const visible = computed(() => props.visible)

const amountLabel = computed(() => {
  const typeEnum = {
    spend: '支付金额(元)',
    beginning: '缴纳金额(元)',
    pay: '缴纳金额(元)',
  }
  return typeEnum[props.type]
})
const formatIndex = computed((val) => (String(val).length === 1 ? `0${val}` : `${val}`))
const data: any = computed(() => JSON.parse(props.data))

// 支付保证金明细
const getSpendList = async () => {
  loading.value = true
  const res = await api.getPaymentBond({ id: data.value.id })
  if (res.code === 200) {
    const hbsdList = res.data.hbsdList || []
    summaryList.value = res.data.bondCollectVOList || []
    const formatList = formatData(hbsdList)
    baseData.value = {
      ...res.data,
      hbsdList: formatList,
    }
  }

  loading.value = false
}
// 期初保证金明细
const getBeginList = async () => {
  loading.value = true
  const res = await api.getBeginBondShareDetail({ id: data.value.id })
  if (res.code === 200) {
    const data = res.data || {}
    let hbsdList = []
    const financeBondShareholderDetailed = data.financeBondShareholderDetailed || {}
    if (financeBondShareholderDetailed.bondId) {
      hbsdList = [financeBondShareholderDetailed]
      financeBondShareholderDetailed.disburseBond = data.bondDetailedBond
    }

    const formatList = formatData(hbsdList)
    baseData.value = { ...res.data, hbsdList: formatList }
  }
  loading.value = false
}
// 缴纳保证金明细
const getPaymentList = async () => {
  loading.value = true
  const res = await api.getHappenBondDetail({ id: data.value.id })
  if (res.code === 200) {
    const data = res.data || {}
    let hbsdList = []
    const financeBondShareholderDetailed = data.financeBondShareholderDetailed || {}
    if (financeBondShareholderDetailed.bondId) {
      hbsdList = [financeBondShareholderDetailed]
      financeBondShareholderDetailed.disburseBond = data.bondDetailedBond
    }
    const formatList = formatData(hbsdList)
    baseData.value = { ...res.data, hbsdList: formatList }
  }
  loading.value = false
}
const formatData = (hbsdList = []) => {
  return hbsdList.map((item) => {
    const list = []
    const isParentNull = !item.parentDeptName && !item.parentMgrName && !item.parentMgrCode
    const isGrandpaNull = !item.grandpaDeptName && !item.grandpaMgrName && !item.grandpaMgrCode
    const isCompanyNull = !item.companyBond && !item.companyRatio

    const dict = {
      0: '本人',
      1: isParentNull ? '-' : `${item.parentDeptName || ''} ${item.parentMgrName || ''} ${item.parentMgrCode || ''}`,
      2: isGrandpaNull
        ? '-'
        : `${item.grandpaDeptName || ''} ${item.grandpaMgrName || ''} ${item.grandpaMgrCode || ''}`,
      3: isCompanyNull ? '-' : '公司',
    }

    const ratioDict = {
      0: Number.isNaN(item.selfRatio) ? '-' : Number(item.selfRatio * 100).toFixed(0),
      1: Number.isNaN(item.parentRatio) || +item.parentRatio === 0 ? '-' : Number(item.parentRatio * 100).toFixed(0),
      2: Number.isNaN(item.grandpaRatio) || +item.grandpaRatio === 0 ? '-' : Number(item.grandpaRatio * 100).toFixed(0),
      3: Number.isNaN(item.companyRatio) || +item.companyRatio === 0 ? '-' : Number(item.companyRatio * 100).toFixed(0),
    }

    const amountDict = {
      0: Number.isNaN(item.selfBond) ? '-' : Number(item.selfBond).toFixed(2),
      1: Number.isNaN(item.parentBond) || +item.parentBond === 0 ? '-' : Number(item.parentBond).toFixed(2),
      2: Number.isNaN(item.grandpaBond) || +item.grandpaRatio === 0 ? '-' : Number(item.grandpaBond).toFixed(2),
      3: Number.isNaN(item.companyBond) || +item.companyBond === 0 ? '-' : Number(item.companyBond).toFixed(2),
    }

    for (let i = 0; i < 4; i++) {
      list.push({
        type: dict[i],
        ratio: ratioDict[i],
        amount: amountDict[i],
      })
    }

    list.push({
      type: '合计',
      ratio: 100,
      amount: Number(item.disburseBond).toFixed(2),
    })

    item.tableList = list
    return item
  })
}
// 导出
const exportInfor = () => {
  api
    .exportDetailById({ id: data.value.id })
    .then((res) => {
      const blob = new Blob([res])
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = '详情' + '.xls'
      link.href = url
      link.click()
      listLoading.value = false
      loadingExport.value = false
      ElMessage.success('导出成功')
    })
    .catch(() => {
      ElMessage.error('导出失败')
    })
}

watchEffect(() => {
  if (props.visible) {
    if (props.type === 'spend') {
      getSpendList()
    } else if (props.type === 'beginning') {
      getBeginList()
    } else if (props.type === 'pay') {
      getPaymentList()
    }
  }
})
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="title + '详情'"
    top="10vh"
    width="800px"
    :destroy-on-close="true"
    @close="emits('close')"
  >
    <div v-loading="loading" class="detail-content">
      <TitleBar
        ><template #title>{{ title }}信息</template></TitleBar
      >
      <div class="title-content">
        <div class="text-box">
          <text-item label="单据编号">{{ baseData.bondCode }}</text-item>
          <text-item label="录入时间">{{ baseData.payTime }}</text-item>
          <text-item :label="title"
            ><strong>{{ baseData.bondDetailedBond }}</strong
            >元</text-item
          >
        </div>
        <div class="text-box">
          <text-item label="用户姓名">{{ baseData.userRealName }}</text-item>
          <text-item label="所在区域">{{ baseData.depParentName }}</text-item>
          <text-item label="所在部门">{{ baseData.departmentName }}</text-item>
        </div>
        <div class="text-box">
          <text-item label="审核状态">{{ baseData.checkStatusName }}</text-item>
          <text-item label="审核时间">{{ baseData.checkDate }}</text-item>
          <text-item label="审核人">{{ baseData.checkUserName }}</text-item>
        </div>
        <div class="dashed" />
        <!-- 缴纳保证金 & 支付保证金 -->
        <div v-if="['payment', 'spend'].includes(type)" class="text-box">
          <text-item label="付款银行">{{ baseData.bankInfo }}</text-item>
          <text-item label="银行编号">{{ baseData.cardCode }}</text-item>
          <text-item />
        </div>
        <!-- 支付保证金 -->
        <div v-if="type === 'spend'" class="text-box">
          <text-item label="收款银行">{{ baseData.payBankInfo }}</text-item>
          <text-item label="银行卡号">{{ baseData.payCardInfo }}</text-item>
          <text-item />
        </div>
        <div class="dashed" />
        <TitleBar v-if="type === 'spend'">
          <template #title> 汇总 </template>
        </TitleBar>
        <el-table border :data="summaryList">
          <el-table-column min-width="130" prop="userName" label="姓名" />
          <el-table-column min-width="100" prop="deptName" label="部门" />
          <el-table-column min-width="120" prop="bond" label="小计(元)" />
        </el-table>
        <div class="dashed" />
        <TitleBar v-if="type === 'spend'">
          <template #title> 导出信息 </template>
          <template #right>
            <el-button type="primary" @click="exportInfor">导出</el-button>
          </template>
        </TitleBar>
        <div v-for="(item, key) in baseData.hbsdList" :key="key">
          <div v-if="type === 'spend'" class="detail-header">
            <div class="header-left">
              <div class="index">No.{{ key + 1 || formatIndex }}</div>
              <div class="content">
                <span>保证金编码:</span>
                <span>{{ item.bondCode }}</span>
              </div>
            </div>
            <div class="header-right">{{ item.typeName }}</div>
          </div>
          <el-table border :data="item.tableList">
            <el-table-column min-width="130" prop="type" label="类型" />
            <el-table-column min-width="100" prop="ratio" label="承担比例(%)" />
            <el-table-column min-width="120" prop="amount" :label="amountLabel" />
          </el-table>
          <div class="dashed" />
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<style lang="scss" scoped>
.detail-content {
  // 标题条内容盒子
  .title-content {
    padding: 0 21px 0;
  }
  // 文字信息盒子
  .text-box {
    display: flex;
    margin-bottom: 16px;
    height: 22px;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #989ea6;
    line-height: 22px;
  }
  .dashed {
    border-bottom: 1px dashed #dbdee9;
    margin: 20px 0;
  }
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  .header-left {
    display: flex;
    .index {
      font-size: 24px;
      line-height: 32px;
      height: 32px;
      color: #3370ff;
      font-family: '字体1';
      margin-right: 12px;
    }
    .content {
      font-size: 14px;
      font-weight: 600;
      color: #1f2329;
      line-height: 36px;
      display: inline-block;
      .content-date {
        padding-left: 15px;
      }
    }
  }
  .header-right {
    padding-right: 10px;
    font-weight: bold;
    color: #f56c6c;
  }
}
</style>

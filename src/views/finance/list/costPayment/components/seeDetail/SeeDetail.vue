<!--
 * @Description 成本付款单查看详情
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-011 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-011 14:15:02
-->
<script setup lang="ts">
import BtnDotStatus from '@/components/BtnDotStatus/BtnDotStatus.vue'
import CheckDotStatus from '@/components/CheckDotStatus/CheckDotStatus.vue'
import BillsCard from '@/components/Card/BillsCard.vue'

const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close'])

function onClose() {
  emits('close')
}

function onComplete() {
  emits('close')
}

// todo
const process = [{ status: 3, checkName: '张小明-总经理室-系统研发部', date: '2023-10-11 12:23:00' }]
</script>
<template>
  <div>
    <el-dialog width="1200" title="成本付款单" :model-value="true" :before-close="onClose">
      <template #header>
        <header class="header flex justify-between pl-46px pt-14px pr-40px">
          <div class="title flex">
            <div class="mr-15px">成本付款单</div>
            <BtnDotStatus :status="1" :options="{ 1: 'complete' }">已通过</BtnDotStatus>
          </div>
        </header>
      </template>
      <section class="process ml-20px">
        <div class="process-bar"><div /></div>
        <div v-for="item in process" :key="process.indexOf(item)" class="process-item">
          <CheckDotStatus
            class="mr-20px"
            :status="item.status"
            :options="{ 1: 'complete', 0: 'destroy', 2: 'fail', 3: 'complete' }"
            >已通过</CheckDotStatus
          >
          <template v-if="[1, 0].includes(item.status)">
            <div class="label">审核人：</div>
            <div class="value">{{ item.checkName }}</div>
            <div class="label">审核时间：</div>
            <div class="value">{{ item.date }}</div>
          </template>
          <template v-if="[2].includes(item.status)">
            <div class="label">审核人：</div>
            <div class="value">{{ item.checkName }}</div>
            <div class="label">审核时间：</div>
            <div class="value">{{ item.date }}</div>
            <div class="reject">
              <div class="label">驳回原因：</div>
              <div class="value">{{ item.rejectReason }}</div>
            </div>
          </template>
          <template v-if="[3].includes(item.status)">
            <div class="label">制单人：</div>
            <div class="value">{{ item.checkName }}</div>
            <div class="label">制单时间：</div>
            <div class="value">{{ item.date }}</div>
          </template>
        </div>
      </section>
      <section class="mt-30px">
        <BillsCard sub-title="合计:4800元" title="单据编号：ES-YU-3929-000001">
          <template #default="{ headerStyle }">
            <div class="p-24px">
              <el-table :header-cell-style="headerStyle" border :data="[{ type: '装修成本' }, { type: '装修成本' }]">
                <el-table-column label="成本项目单号" prop="type" />
                <el-table-column label="项目类型" />
                <el-table-column label="支出类型" />
                <el-table-column label="支出明细" />
                <el-table-column label="成本金额(元)" />
                <el-table-column label="已付金额(元)" />
                <el-table-column label="待付金额(元)" />
                <el-table-column label="付款金额(元)" />
              </el-table>
              <el-row class="p-24px">
                <el-col :span="8">
                  <el-form-item label="收款人姓名：">
                    <div class="value">哈哈哈</div>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="收款银行：">
                    <div class="value">哈哈哈</div>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="银行卡号：">
                    <div class="value">哈哈哈</div>
                  </el-form-item>
                </el-col>
                <el-form-item label="备注：">
                  <div class="value mb-15px">
                    这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注这里备注
                  </div>
                </el-form-item>
                <el-form-item label="证明材料">
                  <div class="flex flex-wrap gap-16px">
                    <el-image
                      v-for="item in [
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                        'https://ts2.cn.mm.bing.net/th?id=OIP-C.2un7-gEZ1TX6va8w1A4t0QHaE8&w=306&h=204&c=8&rs=1&qlt=90&o=6&dpr=1.1&pid=3.1&rm=2',
                      ]"
                      :key="item"
                      :src="item"
                      :preview-src-list="[item]"
                      class="w-120px h-90px"
                    />
                  </div>
                </el-form-item>
              </el-row>
            </div>
          </template>
        </BillsCard>
      </section>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.header {
  padding-bottom: 20px;
  border-bottom: 1px solid #dbdee9;
  .title {
    font-size: 20px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #333333;
  }
}
.process {
  display: flex;
  flex-direction: column;
  gap: 30px;
  grid-gap: 30px;
  position: relative;
  &-bar {
    position: absolute;
    padding: 18px 8px;
    top: 0;
    left: 0;
    height: 100%;

    > div {
      width: 1px;
      height: 100%;
      background-color: #dbdee9;
    }
  }
  .process-item {
    display: flex;
    flex-wrap: wrap;
    .reject {
      margin-left: 111px;
      margin-top: 7px;
      display: flex;
    }
    .label {
      flex-shrink: 0;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #989ea6;
      line-height: 22px;
    }
    .value {
      margin-right: 32px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #1f2329;
      line-height: 22px;
    }
  }
}
.remark {
  display: flex;
  margin: 0 24px;
  .label {
    flex-shrink: 0;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #989ea6;
    line-height: 22px;
  }
}
.card-desc {
  display: flex;
  font-size: 14px;
  .title {
    font-weight: 600;
    color: #1f2329;
  }
  .label {
    color: #989ea6;
    margin-left: 54px;
  }
  .value {
    color: #1f2329;
  }
}
.table-header {
  margin: 24px 24px 0 24px;
  height: 50px;
  border: 1px solid #dbdee9;
  padding: 15px;
  font-size: 16px;
  font-weight: 500;
  color: #252525;
}
.section-title {
  display: flex;
  font-size: 20px;
  font-weight: 500;
  color: #252525;
  align-items: center;
  &-sub {
    font-size: 14px;
    color: #1f2329;
    > span {
      color: #f39700;
      font-size: 18px;
      font-weight: 700;
    }
  }
  .primary {
    color: #3370ff;
  }
}

.label {
  color: #989ea6;
}
.value {
  color: #1f2329;
}
:deep(.el-form-item) {
  margin: 0;
  .el-form-item__label {
    color: #989ea6;
  }
}
</style>

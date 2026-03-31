<!--
 * @Description: 出库单打印
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-11-29 14:12:23
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-30 07:55:51
-->
<template>
  <div>
    <el-dialog :model-value="visible" :before-close="onCancel" width="1000px">
      <div id="out" class="printing-table">
        <div class="header">
          <div class="header-bar">
            <div class="header-logo" />
            <div class="header-title">办公用品出库</div>
          </div>
          <div class="hz-flex-row-between row">
            <div class="row-item">
              <div class="label">表单编号：</div>
              <div class="value">{{ data.outNumber }}</div>
            </div>
            <div class="row-item">
              <div class="label">单据日期：</div>
              <div class="value">{{ data.currentDay }}</div>
            </div>
          </div>
          <div class="hz-flex-row-between row">
            <div class="row-item">
              <div class="label">领用部门：</div>
              <div class="value">{{ data.outDeptName }}</div>
            </div>
            <div class="row-item">
              <div class="label">仓库名称：</div>
              <div class="value">{{ data.storeName }}</div>
            </div>
          </div>
        </div>
        <div class="content">
          <table border cellpadding="0" cellspacing="0">
            <thead>
              <tr>
                <th style="width: 15%">存货编码</th>
                <th style="width: 15%">存货名称</th>
                <th style="width: 15%">规格型号</th>
                <th style="width: 15%">主计量单位</th>
                <th style="width: 15%">数量</th>
                <th style="width: 20%">备注</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="item in tableData" :key="item.itemName">
                <!-- <td>{{ index + 1 }}</td> -->
                <td class="text-left">{{ item.goodsCode }}</td>
                <td class="text-left">{{ item.goodsAbbr }}</td>
                <td class="text-left">{{ item.goodsModel }}</td>
                <td>{{ item.goodsUnitName }}</td>
                <td>{{ item.number }}</td>
                <td class="text-left">{{ item.remark }}</td>
              </tr>
              <tr>
                <td class="text-left">合计</td>
                <td />
                <td />
                <td />
                <td>{{ data.summary }}</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
        <div class="footer">
          <el-row class="row">
            <el-col :span="8" class="row-item">
              <div class="label">制单人：</div>
              <div class="value">{{ data.createBy }}</div>
            </el-col>
            <el-col :span="8" class="row-item">
              <div class="label">审核人：</div>
              <div class="value">{{ data.checkUserName }}</div>
            </el-col>
            <el-col :span="8" class="row-item">
              <div class="min-label">领用人确认签字：</div>
              <div class="value" />
            </el-col>
          </el-row>
        </div>
      </div>
      <template #footer>
        <div class="px-32px">
          <el-button @click="onCancel">取消</el-button>
          <el-button v-print="'#out'" type="primary">打 印</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const data = reactive({
  visible: true,
  tableData: props.data.tableData || [],
})
const emit = defineEmits(['cancel'])
const { visible, tableData } = toRefs(data)
function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
@media print {
  @page {
    size: auto;
    margin: 20mm 15mm 30mm 15mm;
    .printing-table {
      page-break-after: always;
    }
  }
}
.printing-table {
  width: 100%;
  .header {
    margin-bottom: 20px;
    .header-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      .header-logo {
        width: 50px;
        height: 40px;
        line-height: 40px;
        background: url('~@/assets/menu_logo.png');
        background-size: cover;
      }
      .header-title {
        font-size: 1.4rem;
      }
    }
    .header-item {
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }
  }
  .content {
    margin-bottom: 10px;
    table {
      width: 100%;
      border-collapse: collapse;
      border: none;
      // width: 200px;
      tr {
        td {
          border: solid #000 1px;
          height: 20px;
          width: 8%;
          text-align: center;
        }
        th {
          border: solid #000 1px;
          height: 20px;
          width: 8%;
          text-align: center;
        }
      }
    }
    .text-left {
      padding-left: 20px;
      text-align: left;
    }
    .text-right {
      padding-right: 20px;
      text-align: right;
    }
    // table
    //   {
    //       border-collapse: collapse;
    //       border: none;
    //       width: 200px;
    //   }
    //   td
    //   {
    //       border: solid #000 1px;
    //   }
  }
  .row {
    margin-bottom: 10px;
    .row-item {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .label {
        // width: 70px;
        min-width: 80px;
      }
      .value {
        min-width: 140px;
      }
      .min-label {
        min-width: 180px;
      }
    }
  }
}
</style>

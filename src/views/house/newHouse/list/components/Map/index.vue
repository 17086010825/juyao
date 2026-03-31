<!--
 * @Author: bowen
 * @Date: 2022-11-07 16:31:56
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-18 10:06:22
 * @Description: file content
-->
<script setup lang="ts">
import BaiduMap from '@/components/BaiduMap/BaiduMap.vue'
import OptionsControl from './components/OptionsControl.vue'
import HouseCardVue from './components/HouseCard.vue'
import { useMapStore } from '@/views/house/newHouse/list/store/useMapStore'
const mapStore = useMapStore()

const BMap = (window as any).BMap

const showList = ref(true)

const height = ref(0)

const mapGL = ref()
const zoom = ref(12)
/**
 * @description: 显示列表
 * @return {*}
 */
const handleShowList = () => {
  showList.value = !showList.value
}

/**
 * @description: 设置可视区域经纬度
 * @return {*}
 */
const setBounds = () => {
  const southWest = mapGL.value.getBounds().getSouthWest()
  const northEast = mapGL.value.getBounds().getNorthEast()
  mapStore.params.coordinateVO.upperLongitude = northEast.lng
  mapStore.params.coordinateVO.lowerLongitude = southWest.lng
  mapStore.params.coordinateVO.leftLatitude = southWest.lat
  mapStore.params.coordinateVO.rightLatitude = northEast.lat
}

const initMarker = (list) => {
  mapGL.value.clearOverlays()
  if (!list) {
    return
  }
  list.forEach((item) => {
    let label
    const opts = {
      position: new BMap.Point(item.longitude, item.latitude), // 指定文本标注所在的地理位置
    }

    // 新房
    label = new BMap.Label(
      `
          <div class="bmap_community">
            <div>${item.villageName}</div>
            <div style="margin-left:6px">(${item.totalPriceSection}/套)</div>
          </div>
        `,
      { ...opts, enableMassClear: false }
    )
    label.addEventListener('click', () => {
      mapGL.value.clearOverlays()
      const info = new BMap.Label(
        `
          <div class="bmap_house_card">
            <img src="${item.houseCover}" class="bmap_house_list_card_img" />
            <div class="bmap_house_list_card_info">
              <div class="bmap_house_list_card_info_title">
                ${item.villageName}
                <el-tag>${item.flagExistName}</el-tag>
              </div>
              <div class="bmap_house_list_card_sub">
                ${item.purpose}
              </div>
              <div>
                ${item.feature.split(',').map((tag: string) => `<div class="bmap_house_list_card_tag">${tag}</div>`)}
              </div>
              <div class="jy-flex-row jy-align-baseline bmap_house_list_card_price">
                <div class="bmap_house_list_card_totalPrice">${item.totalPriceSection}</div>
                <div class="bmap_house_list_card_unitPrice">${item.priceSection}</div>
              </div>
            </div>
          </div>
        `,
        {
          ...opts,
          offset: {
            width: 0,
            height: -80,
          },
        }
      )

      mapGL.value.addOverlay(info)
    })
    mapGL.value.addOverlay(label)
  })
}

const renderRegion = (arr?: any[]) => {
  const list = arr || mapStore.mapHouseList.regions || []
  console.log('🚀 ~ file: BillsConfig.vue:107 ~ renderRegion ~ list', list)

  mapGL.value.clearOverlays()
  if (!list.length) {
    return
  }
  list.forEach((item) => {
    const opts = {
      position: new BMap.Point(item.longitude, item.latitude), // 指定文本标注所在的地理位置
    }
    const label = new BMap.Label(`${item.regionName}<br/>${item.count}套`, opts)
    // 自定义文本标注样式
    label.setStyle({
      border: 0,
      width: '84px',
      height: '84px',
      transform: 'translate(-42px, -42px)',
      borderRadius: '180px',
      background: 'rgba(58, 126, 255, .9)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
    })
    mapGL.value.addOverlay(label)
    // 行政区鼠标hover
    label.addEventListener(
      'mouseover',
      (e: any) => {
        label.setStyle({
          background: 'rgba(240, 65, 52, .9)',
        })
        // mouseEnterMarker(item.position)
      },
      true
    )
    label.addEventListener(
      'mouseout',
      () => {
        label.setStyle({
          background: 'rgba(58, 126, 255, .9)',
        })
        mapGL.value.clearOverlays()
        renderRegion()
      },
      true
    )
    label.addEventListener('click', () => {
      mapGL.value.setZoom(14, {
        zoomCenter: opts.position,
        callback: () => {
          setBounds()
          // getHouse()
        },
      })
    })
  })
}
/**
 * @description: 列表滚动事件
 * @param {*} e
 * @return {*}
 */
const handleScroll = (e: any) => {
  const clientHeight = (document.querySelector('.el-scrollbar__view') as any).clientHeight - 115 * 7
  const currentTop = e.scrollTop
  if (currentTop > clientHeight) {
    // noList = true 的时候说明没有数据 就不进行触底加载
  }
}

const handleMapReady = ({ map, BMap }) => {
  const point = new BMap.Point(116.404, 39.915)
  const marker = new BMap.Marker(point) // 创建标注
  map.addOverlay(marker)
  mapGL.value = map
}

const search = () => {
  setBounds()
  // 行政区视角
  if (11 <= zoom.value && zoom.value < 14) {
    mapStore.getRegion()
    renderRegion()
  }
  // 片区视角下
  else if (14 <= zoom.value && zoom.value < 16) {
    mapStore.getRegion()
    renderRegion()
  }
  // 小区视角下
  else if (16 <= zoom.value) {
    mapStore.getHouse()
    initMarker(mapStore.mapHouseList.firstInfos)
  }
  mapStore.getList()
}

/**
 * @description: 缩放
 * @param {*} _zoom
 * @return {*}
 */
const handleZoomendListener = (_zoom) => {
  zoom.value = _zoom
  search()
}

/**
 * @description:地图平移
 * @return {*}
 */
const handleDragendListener = () => {
  search()
}

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 48 + 38 + 12 + 54 + 16
  height.value = clientHeight - navBarHeight

  search()
})
</script>

<template>
  <div class="main">
    <div class="searchBar">
      <QueryBox :has-more="false">
        <template #show>
          <QueryItem label="楼盘名称">
            <el-input v-model="mapStore.params.villageName" placeholder="请输入楼盘名称" />
          </QueryItem>
          <!-- <QueryItem label="行政区搜索">
            <el-select>
              <el-option v-for="item in regionList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </QueryItem> -->
        </template>
      </QueryBox>
    </div>
    <div class="map" :style="{ height: height + 'px' }">
      <BaiduMap
        id="baidu_map_container"
        :zoom="12"
        lng="125.330802"
        lat="43.917542"
        @ready="handleMapReady"
        @zoomend-listener="handleZoomendListener"
        @dragend-listener="handleDragendListener"
      />
      <div class="left_control">
        <OptionsControl />
        <div class="list">
          <div class="list_title jy-align-center jy-justify-between">
            <div>
              可视区域内为您找到<span style="color: #3072f6">{{ mapStore.mapHouseList?.allCount ?? 0 }}</span
              >套房子
            </div>
            <el-icon v-show="showList" @click="handleShowList">
              <!-- <ArrowDownBold /> -->
            </el-icon>
            <el-icon v-show="!showList" @click="handleShowList">
              <!-- <ArrowUpBold /> -->
            </el-icon>
          </div>
          <div v-show="mapStore.houseList.length" class="list_area">
            <el-scrollbar ref="scrollbar" height="calc(100vh - 400px)" @scroll="handleScroll">
              <template v-for="item in mapStore.houseList" :key="item.id"> <HouseCardVue :data="item" /> </template>
            </el-scrollbar>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.map {
  position: relative;
  #baidu_map_container {
    width: 100%;
    height: 100%;
  }
  .left_control {
    position: absolute;
    top: 14px;
    left: 36px;
    min-width: 360px;
    z-index: 999;
    .list {
      width: 100%;
      margin-top: 12px;
      background-color: #fff;
      box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);
      border-radius: 4px;

      .list_title {
        font-size: 14px;
        padding: 0 16px;
        color: #222;
        height: 60px;
      }

      .list_area {
        .sort {
          padding: 0 16px 16px;
          margin-top: 16px;
          overflow: hidden;

          & > div {
            font-size: 12px;
            margin-right: 16px;
            cursor: pointer;
          }

          .active {
            color: #3072f6 !important;
          }
        }

        .house_card {
          border-bottom: 1px solid #f0f0f0;
          padding: 12px 16px;
          cursor: pointer;

          .img {
            width: 105px;
            height: 80px;
            border-radius: 2px;
          }

          .info {
            font-size: 16px;
            color: #222;
            min-width: 210px;
            margin-left: 16px;

            .info_title {
              width: 210px;
            }

            .sub {
              font-size: 11px;
              margin-top: 8px;
            }

            .tag {
              padding: 3px;
              margin-right: 9px;
              border-radius: 2px;
              background-color: #edf0f3;
              font-family: PingFangSC-Regular;
              font-size: 11px;
              color: #849aae;
              letter-spacing: 0;
              line-height: 11px;
              display: inline-block;
            }

            .price {
              margin-top: 4px;

              .totalPrice {
                font-family: PingFangSC-Semibold;
                font-size: 16px;
                color: #fe615a;
                letter-spacing: 0;
                line-height: 16px;
                margin-right: 7px;
              }

              .unitPrice {
                font-family: PingFangSC-Regular;
                font-size: 11px;
                color: #999;
                letter-spacing: 0;
                line-height: 11px;
              }
            }
          }
        }
      }
    }
  }
}
</style>
<style lang="scss">
.bmap_community {
  position: absolute;
  display: flex;
  background: rgba(58, 126, 255, 1);
  color: #fff;
  padding: 10px 15px;
  border-radius: 5px;
  font-size: 10px;
  top: 0;
  left: 0;
  align-items: center;
  transform: translate(-50%, -50%);

  &:hover {
    background: rgba(240, 65, 52, 1);
  }
}
.bmap_house_card {
  position: absolute;
  display: flex;
  background: rgba(255, 255, 255, 1);
  color: #000;
  padding: 10px 15px;
  border-radius: 5px;
  font-size: 10px;
  top: 0;
  left: 0;
  align-items: center;
  transform: translate(-50%, -50%);
  width: 360px;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 12%), 0 1px 6px -1px rgb(0 0 0 / 12%), 0 2px 4px 0 rgb(0 0 0 / 12%);
  &::after {
    content: '';
    position: absolute;
    width: 8px;
    height: 8px;
    background-color: rgba(255, 255, 255, 1);
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    box-shadow: 0 1px 2px 0 rgb(0 0 0 / 3%), 0 1px 6px -1px rgb(0 0 0 / 2%), 0 2px 4px 0 rgb(0 0 0 / 2%);
  }
}
</style>

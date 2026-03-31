<!--
 * @Author: bowen
 * @Date: 2022-07-26 15:48:49
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 08:31:29
 * @Description: 地图找房
-->
<script setup lang="ts">
import BaiduMapGL from '@/components/BaiduMap/BaiduMapGL.vue'

import { ElLoading } from 'element-plus'
// import SecondRentOptions from './components/SecondRentOptions.vue'
import DrawRoundFindHouseVue from './components/DrawRoundFindHouse.vue'

import { useMapStore } from '@/views/house/second/list/components/store/useMapStore'
const mapStore = useMapStore()

const mapGLInstance: any = ref()
const BMapGL = (window as any).BMapGL

// 当前地图请求的房源类型 1新房 2二手 3租房
const type = ref<1 | 2 | 3>(2)
// 可视区域内房源总数
const allCount = ref(0)

// 是否展示列表
const showList = ref(false)
// 当前筛选项
const currentOption = reactive<any>({})
// 可视区域经纬度
const bounds = reactive({
  maxLatitude: 0,
  maxLongitude: 0,
  minLatitude: 0,
  minLongitude: 0,
})
// 搜索input值
const input = ref('')
// 排序code
const sortCode = ref(0)
// 列表搜索参数
const houseListParams = reactive({
  page: 1,
  size: 50,
  keyword: '',
  villageCode: '',
})
// scrollbar ref
const scrollbar = ref()

// 列表为空
const noList = ref(false)


/**
 * @description: 设置可视区域经纬度
 * @return {*}
 */
const setBounds = () => {
  mapStore.bounds.upperLongitude = mapGLInstance.value.getBounds().ne.lng
  mapStore.bounds.rightLatitude = mapGLInstance.value.getBounds().ne.lat
  mapStore.bounds.lowerLongitude = mapGLInstance.value.getBounds().sw.lng
  mapStore.bounds.leftLatitude = mapGLInstance.value.getBounds().sw.lat
}

/**
 * @description: 调用查找可视区域
 * @return {*}
 */
const getHouse = async () => {
  // const params = currentOption
  // params.sortCode = formatSortCode()
  // const res = await mapFindHouse({
  //   type: type.value,
  //   mapFindType: state.mapFindType === 0 ? null : state.mapFindType,
  //   maxLatitude: bounds.maxLatitude,
  //   maxLongitude: bounds.maxLongitude,
  //   minLatitude: bounds.minLatitude,
  //   minLongitude: bounds.minLongitude,
  //   secondHandIndexListDTO: type.value === 2 ? params : null,
  //   leaseIndexListDTO: type.value === 3 ? params : null,
  // })

  // state.markerList = res.data.data
  // allCount.value = res.data.allCount
  // // 清空地图marker
  // map.clearOverlays()
  // renderMarkers()
  // getHouseList()
}
/**
 * @description: 格式化本地排序id成后端id
 * @return {*}
 */
const formatSortCode = () => {
  let _sortCode = 1
  switch (sortCode.value) {
    case 0:
      // 默认
      _sortCode = 1
      break
    case 5:
      // 最新
      _sortCode = 2
      break
    case 1:
      // 总价从低到高
      _sortCode = 4
      break
    case 2:
      // 总价从高到低
      _sortCode = 3
      break
    case 3:
      // 面积从低到高
      type.value === 3 ? (_sortCode = 6) : (_sortCode = 8)

      break
    case 4:
      // 面积从高到低
      type.value === 3 ? (_sortCode = 5) : (_sortCode = 6)
      break
    default:
      break
  }
  return _sortCode
}

/**
 * @description: 获取房源列表  可以通过触发可视区域移动 或者是筛选项改变 已经触底加载
 * @param {*} mode
 * @return {*}
 */
const getHouseList = async (mode?: string) => {
  if (mode !== 'add') {
    // 不是加载更多的时候 将page变为1
    houseListParams.page = 1
    // 将没有更多列表的字段关闭
    noList.value = false
  }
  const params = currentOption
  params.sortCode = formatSortCode()
  params.villageCodeList = houseListParams.villageCode ? [houseListParams.villageCode] : null
  // 列表加载
  const loadingInstance = ElLoading.service({
    target: document.querySelector('.list_area') as HTMLElement,
  })
  if (type.value === 2) {
    const listRes = await mapFindHouseListSecondHand({
      page: houseListParams.page,
      size: houseListParams.size,
      maxLatitude: bounds.maxLatitude,
      maxLongitude: bounds.maxLongitude,
      minLatitude: bounds.minLatitude,
      minLongitude: bounds.minLongitude,
      keyword: houseListParams.keyword,
      mapFindType: state.mapFindType === 0 ? null : state.mapFindType,
      ...params,
    })
    if (mode === 'add') {
      state.houseList = state.houseList.concat(listRes.data.records)
    } else {
      state.houseList = listRes.data.records
      if (listRes.data.records.length === 0) {
        noList.value = true
      }
      console.log(scrollbar.value)
      scrollbar.value.setScrollTop(0)
    }
    if (listRes.data.total !== 10000) {
      allCount.value = listRes.data.total
    }
    loadingInstance.close()
  } else if (type.value === 3) {
    const listRes = await mapFindHouseListRent({
      page: houseListParams.page,
      size: houseListParams.size,
      maxLatitude: bounds.maxLatitude,
      maxLongitude: bounds.maxLongitude,
      minLatitude: bounds.minLatitude,
      minLongitude: bounds.minLongitude,
      keyword: houseListParams.keyword,
      mapFindType: state.mapFindType === 0 ? null : state.mapFindType,
      ...params,
    })
    if (mode === 'add') {
      state.houseList = state.houseList.concat(listRes.data.records)
    } else {
      state.houseList = listRes.data.records
      if (listRes.data.records.length === 0) {
        noList.value = true
      }
      console.log(scrollbar.value)
      scrollbar.value.setScrollTop(0)
    }
    if (listRes.data.total !== 10000) {
      allCount.value = listRes.data.total
    }
    loadingInstance.close()
  }
}
/**
 * @description: 渲染marker
 * @return {*}
 */
const renderMarkers = (renderType: 'region' | 'area' | 'village', arr?: any[]) => {
  const list = arr || mapStore.regionList
  mapGLInstance.value.clearOverlays()
  // 行政区渲染
  if (renderType === 'region') {
    list.forEach((item) => {
      const opts = {
        position: new BMapGL.Point(item.longitude, item.latitude), // 指定文本标注所在的地理位置
      }
      const label = new BMapGL.Label(`${item.name}<br/>${item.priceAverage}万<br/>${item.num}套`, opts)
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
      mapGLInstance.value.addOverlay(label)
      // 行政区鼠标hover
      label.addEventListener(
        'mouseover',
        (e: any) => {
          label.setStyle({
            background: 'rgba(240, 65, 52, .9)',
          })
          mouseEnterMarker(item.position)
        },
        true
      )
      label.addEventListener(
        'mouseout',
        () => {
          label.setStyle({
            background: 'rgba(58, 126, 255, .9)',
          })
          mapGLInstance.value.clearOverlays()
          renderMarkers(renderType)
        },
        true
      )
      label.addEventListener('click', () => {
        mapGLInstance.value.setZoom(14, {
          zoomCenter: opts.position,
          callback: () => {
            mapStore.regionCode = item.codeRegion
            search()
          },
        })
      })
    })
  }
  // 大区、商圈 渲染
  else if (renderType === 'area') {
    list.forEach((item) => {
      const opts = {
        position: new BMapGL.Point(item.longitude, item.latitude), // 指定文本标注所在的地理位置
      }
      // 创建文本标注对象
      const label = new BMapGL.Label(
        `
                    <div class="bmap_round">
                        <div>${item.name}</div>
                        <div>${item.priceAverage}万</div>
                        <div>${item.num}套</div>
                    </div>
                `,
        opts
      )
      // 自定义文本标注样式
      label.setStyle({
        border: 0,
      })
      mapGLInstance.value.addOverlay(label)
      label.addEventListener('click', () => {
        mapGLInstance.value.setZoom(16, {
          zoomCenter: opts.position,
          callback: () => {
            search()
          },
        })
      })
    })
  }
  // 小区 渲染
  else if (renderType === 'village') {
    list.forEach((item) => {
      let opts = {
        position: new BMapGL.Point(item.longitude, item.latitude), // 指定文本标注所在的地理位置
      }
      // 创建文本标注对象
      let label: any
      if (type.value === 1) {
        // 新房
        label = new BMapGL.Label(
          `
                        <div class="bmap_community">
                            <div>${item.name}</div>
                            <div>&nbsp;|&nbsp;</div>
                            <div class="bmap_community_price">${item.price}元/m²</div>
                        </div>
                    `,
          opts
        )
      } else if (type.value === 2) {
        // 二手房
        label = new BMapGL.Label(
          `
                        <div class="bmap_community">
                            <div>${item.name}</div>
                            <div>&nbsp;|&nbsp;</div>
                            <div>${item.num}套</div>
                            <div class="bmap_community_price">${item.priceAverage}万</div>
                        </div>
                    `,
          opts
        )
      } else {
        // 租房
        label = new BMapGL.Label(
          `
                        <div class="bmap_community">
                            <div>${item.name}</div>
                            <div>&nbsp;|&nbsp;</div>
                            <div>${item.number}套</div>
                            <div class="bmap_community_price">${item.price}元/月</div>
                        </div>
                    `,
          opts
        )
      }
      // 自定义文本标注样式
      label.setStyle({})
      mapGLInstance.value.addOverlay(label)
      label.addEventListener(
        'mouseover',
        (e: any) => {
          label.setStyle({
            zIndex: '999',
          })
        },
        true
      )
      label.addEventListener(
        'mouseout',
        () => {
          label.setStyle({
            zIndex: '',
          })
        },
        true
      )
      label.addEventListener(
        'click',
        (e: any) => {
          label.setStyle({
            zIndex: '999',
            background: 'rgba(240, 65, 52, .9)',
          })
          mapStore.getList({ villageCodes: item.codeVillage })
        },
        true
      )
    })
  }
}

/**
 * @description: 画圈找房返回的列表重新渲染
 * @param {*} arr
 * @return {*}
 */
const drawSearch = async (arr: any) => {
  mapStore.publicParams.villageCodes = arr.map(item => item.codeVillage)
  mapStore.getList({ villageCodes: arr.map(item => item.codeVillage) })
  // 重新执行渲染方法
  renderMarkers('village', arr)
}

/**
 * @description: 画图状态
 * @param {*} isDrawing
 * @return {*}
 */
const drawing = (isDrawing: boolean) => {
  if (isDrawing) {
    // 在画图状态时
    // 清空地图marker
    mapGLInstance.value.clearOverlays()
  } else {
    // 退出画图状态时请求当前可视区域内房源
    setBounds()
    getHouse()
  }
}


/**
 * @description: 行政区鼠标hover 边界线
 * @param {*} position
 * @return {*}
 */
const mouseEnterMarker = (position: string) => {
  const arr = position.split(';')
  const ptArr: any[] = []
  arr.forEach((i) => {
    const tmp = i.split(',')
    const pt = new BMapGL.Point(tmp[0], tmp[1])
    ptArr.push(pt)
  })
  const border = new BMapGL.Polygon(ptArr, {
    strokeWeight: 2, // 设置多边形边线线粗
    strokeOpacity: 1, // 设置多边形边线透明度0-1
    StrokeStyle: 'solid', // 设置多边形边线样式为实线或虚线，取值 solid 或 dashed
    strokeColor: '#007dff', // 设置多边形边线颜色
    fillColor: '#99d7ff', // 设置多边形填充颜色
    fillOpacity: 0.4, // 设置多边形填充颜色透明度0-1 注：标红的地放你们可以去掉看一下效果，自己体验一下
  })
  mapGLInstance.value.addOverlay(border)
}
/**
 * @description: 显示列表
 * @return {*}
 */
const handleShowList = () => {
  showList.value = !showList.value
}

/**
 * @description: 点击列表排序
 * @param {*} id
 * @return {*}
 */
const handleSort = (id: number) => {
  console.log(id)
  if (sortCode.value === 1 && id === 1) {
    sortCode.value = 2
  } else if (sortCode.value === 3 && id === 3) {
    sortCode.value = 4
  } else {
    sortCode.value = id
  }
  // getHouse()
}
/**
 * @description: 触底
 * @param {*} debounce
 * @return {*}
 */
// const reachBottom = debounce(() => {
//   houseListParams.page += 1
//   getHouseList('add')
// }, 500)
/**
 * @description: 列表滚动事件
 * @param {*} e
 * @return {*}
 */
// const handleScroll = (e: any) => {
//   let clientHeight = (document.querySelector('.el-scrollbar__view') as any).clientHeight - 115 * 7
//   const currentTop = e.scrollTop
//   if (currentTop > clientHeight) {
//     // noList = true 的时候说明没有数据 就不进行触底加载
//     if (noList.value === false) {
//       reachBottom()
//     }
//   }
// }


const search = async () => {
  const zoom = mapGLInstance.value.getZoom()
  setBounds()
  // 行政区视角
  if (11 <= zoom && zoom < 14) {
    await mapStore.getRegion()
    renderMarkers('region')
  }
  // 片区视角下
  else if (14 <= zoom && zoom < 16) {
    await mapStore.getArea()
    renderMarkers('area', mapStore.areaList)
  }
  // 小区视角下
  else if (16 <= zoom) {
    await mapStore.getVillage()
    // 是搜索状态的话渲染放到下面watch里监听,不是搜索状态在这里渲染
    if (!mapStore.isSearchStatus) {
      renderMarkers('village', mapStore.villageList)
    }
  }
  mapStore.getList()
}

const handleReady = ({ mapInstance }) => {
  mapGLInstance.value = mapInstance
  search()
}

/**
 * @description: 缩放
 * @param {*} _zoom
 * @return {*}
 */
const handleZoomendListener = (_zoom) => {
  search()
}

/**
 * @description:地图平移
 * @return {*}
 */
const handleDragendListener = () => {
  search()
}
/**
 * @description: 监听小区列表变化(通过搜索查询会触发)
 * @return {*}
 */
watch(() => mapStore.villageList, (list) => {
  if (mapStore.isSearchStatus) {
    renderMarkers('village', list)
  }
})

</script>
<template>
  <div class="main" style="position:relative">
    <BaiduMapGL @ready="handleReady" @zoomend-listener="handleZoomendListener"
      @dragend-listener="handleDragendListener" />
    <div class="left_control">


      <div class="list" v-show="type !== 1">
        <div class="list_title jy-align-center jy-justify-between">
          <div>
            可视区域内为您找到<span style="color: #3072f6">{{ mapStore.allCount || 0 }}</span>套房子
          </div>
          <IconifyIconOffline v-show="showList" icon="ArrowUp" @click="handleShowList" />
          <IconifyIconOffline v-show="!showList" icon="ArrowDown" @click="handleShowList" />

        </div>
        <div v-show="showList" class="list_area">
          <div class="sort jy-flex-row">
            <div @click="handleSort(0)" :class="sortCode === 0 ? 'active' : ''">默认</div>
            <div @click="handleSort(1)" :class="sortCode === 1 || sortCode === 2 ? 'active' : ''" class="jy-align-center">
              <span style="margin-right:6px">价格</span>
              <IconifyIconOffline v-show="sortCode !== 1 && sortCode !== 2" icon="Sort" />
              <IconifyIconOffline v-show="sortCode === 1" icon="SortUp" />
              <IconifyIconOffline v-show="sortCode === 2" icon="SortDown" />

            </div>
            <div @click="handleSort(3)" :class="sortCode === 3 || sortCode === 4 ? 'active' : ''" class="jy-align-center">
              <span style="margin-right:6px">面积</span>

              <IconifyIconOffline v-show="sortCode !== 3 && sortCode !== 4" icon="Sort" />

              <IconifyIconOffline v-show="sortCode === 3" icon="SortUp" />

              <IconifyIconOffline v-show="sortCode === 4" icon="SortDown" />

            </div>
            <div @click="handleSort(5)" :class="sortCode === 5 ? 'active' : ''" class="jy-align-center">最新</div>
          </div>
          <el-scrollbar height="calc(100vh - 400px)" ref="scrollbar">
            <div v-for="item in mapStore.houseList" :key="item.code" class="house_card jy-flex-row">
              <img :src="item.coverUrl || 'https://www.juyao365.com/h5/static/images/secondHouse.png'" alt=""
                class="img" />
              <div class="info">
                <div class="info_title">{{ item.nameVillage }}</div>
                <div class="sub">
                  {{ item.toku }} | {{ item.buildArea }}m²
                  <span v-if="item.directionName">| 朝向:{{ item.directionName }}</span>
                  <span v-if="item.floor">&nbsp;|&nbsp;{{ item.floor }}层</span>
                </div>
                <div class="jy-flex-row" style="margin-top: 8px">
                  <div v-for="label in item.houseTags" :key="label" class="jy-bg-white-orange" style="margin-right: 9px;">
                    {{ label }}
                  </div>
                </div>
                <div class="jy-flex-row jy-align-baseline price" v-if="type === 2">
                  <div class="totalPrice">{{ item.priceSell }}万</div>
                  <div class="unitPrice">{{ item.priceAverage }}元/m²</div>
                </div>
                <div class="jy-flex-row jy-align-baseline price" v-else>
                  <div class="totalPrice">{{ item.price }}元</div>
                </div>
              </div>
            </div>
          </el-scrollbar>
        </div>
      </div>
    </div>

    <DrawRoundFindHouseVue :map-ref="mapGLInstance" :markers="mapStore.villageList" @drawSearch="drawSearch"
      @drawing="drawing" />
  </div>
</template>
<style lang="scss" scoped>
.main {
  width: 100%;
  height: calc(100vh - 243px);

  #baidu_map_gl_container {
    width: 100%;
    height: 100%;
  }

  .left_control {
    position: absolute;
    top: 12px;
    left: 36px;
    min-width: 370px;
    z-index: 999;

    .select {
      background-color: #fff;
      padding: 10px 0;
      box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);
      border-radius: 4px;
      padding-left: 24px;
    }

    .list {
      width: 100%;
      background-color: #fff;
      box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);
      border-radius: 4px;

      .list_title {
        font-size: 14px;
        padding: 0 16px;
        color: #222;
        height: 50px;
      }

      .list_area {
        .sort {
          padding: 0 16px 16px;
          margin-top: 0px;
          overflow: hidden;

          &>div {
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
.bmap_round {
  position: absolute;
  display: flex;
  flex-direction: column;
  color: #fff;
  border-radius: 180px;
  background: rgba(58, 126, 255, 0.9);
  border: 0;
  padding: 10px;
  font-size: 10px;
  height: 84px;
  width: 84px;
  justify-content: center;
  align-content: center;
  text-align: center;

  &:hover {
    background: rgba(240, 65, 52, 0.9);
  }
}

.bmap_community {
  position: absolute;
  display: flex;
  background: rgba(58, 126, 255, 1);
  color: #fff;
  padding: 10px 15px;
  border-radius: 25px;
  font-size: 10px;
  top: 0;
  left: 0;
  align-content: center;
  transform: translate(-50%, -50%);

  &_price {
    border-radius: 10px;
    background-color: #fff;
    padding: 1px 6px;
    color: rgba(58, 126, 255, 1);
    margin-left: 8px;
  }

  &::after {
    content: '';
    position: absolute;
    width: 8px;
    height: 8px;
    background-color: rgba(58, 126, 255, 1);
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
  }

  &:hover {
    background: rgba(240, 65, 52, 1);

    &::after {
      content: '';
      position: absolute;
      width: 8px;
      height: 8px;
      background-color: rgba(240, 65, 52, 1);
      bottom: -4px;
      left: 50%;
      transform: translateX(-50%) rotate(45deg);
    }
  }
}
</style>

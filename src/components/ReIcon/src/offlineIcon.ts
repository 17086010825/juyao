/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-01 15:29:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 10:46:11
 */
import { addIcon } from '@iconify/vue/dist/offline'

/**
 * 这里存放本地图标，在 src/layout/index.vue 文件中加载，避免在首启动加载
 */

// 本地菜单图标，后端在路由的icon中返回对应的图标字符串并且前端在此处使用addIcon添加即可渲染菜单图标
import HomeFilled from '@iconify-icons/ep/home-filled'
import InformationLine from '@iconify-icons/ri/information-line'
import Lollipop from '@iconify-icons/ep/lollipop'
import Plus from '@iconify-icons/ep/plus'
import Edit from '@iconify-icons/ep/edit'
import Minus from '@iconify-icons/ep/minus'
import Setting from '@iconify-icons/ep/setting'
import ArrowUp from '@iconify-icons/ep/arrow-up'
import ArrowDown from '@iconify-icons/ep/arrow-down'
import Sort from '@iconify-icons/ep/sort'
import SortUpLine from '@iconify-icons/ep/sort-up'
import SortDownLine from '@iconify-icons/ep/sort-down'
import Location from '@iconify-icons/ep/location'
import QuestionFilled from '@iconify-icons/ep/question-filled'
import WarnTriangleFilled from '@iconify-icons/ep/warn-triangle-filled'
import List from '@iconify-icons/ep/list'
import View from '@iconify-icons/ep/view'
import DocumentRemove from '@iconify-icons/ep/document-remove'
import User from '@iconify-icons/ep/user'
import Delete from '@iconify-icons/ep/delete'
import CirclePlus from '@iconify-icons/ep/circle-plus'
import Select from '@iconify-icons/ep/select'
import CloseBold from '@iconify-icons/ep/close-bold'
import WarningFilled from '@iconify-icons/ep/warning-filled'
import Operation from '@iconify-icons/ep/operation'
import Download from '@iconify-icons/ep/download'
import DocumentCopy from '@iconify-icons/ep/document-copy'
import Switch from '@iconify-icons/ep/switch'
import Bell from '@iconify-icons/ep/bell'

//  'arrow-up-line' : 'arrow-down-line'"

addIcon('homeFilled', HomeFilled)
addIcon('informationLine', InformationLine)
addIcon('lollipop', Lollipop)
addIcon('plus', Plus)
addIcon('edit', Edit)
addIcon('minus', Minus)
addIcon('setting', Setting)
addIcon('arrow-up', ArrowUp)
addIcon('arrow-down', ArrowDown)
addIcon('Sort', Sort)
addIcon('sort-up-line', SortUpLine)
addIcon('sort-down-line', SortDownLine)
addIcon('location', Location)
addIcon('question-filled', QuestionFilled)
addIcon('warn-triangle-filled', WarnTriangleFilled)
addIcon('list', List)
addIcon('view', View)
addIcon('document-remove', DocumentRemove)
addIcon('user', User)
addIcon('delete', Delete)
addIcon('circle-plus', CirclePlus)
addIcon('select', Select)
addIcon('close-bold', CloseBold)
addIcon('warning-filled', WarningFilled)
addIcon('operation', Operation)
addIcon('download', Download)
addIcon('documentCopy', DocumentCopy)
addIcon('switch', Switch)
addIcon('bell', Bell)

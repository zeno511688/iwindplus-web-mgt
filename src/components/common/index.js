import Pagination from './Pagination' // 自定义分页组件
import UploadImage from './UploadImage/index.vue' // 自定义分页组件

export default function install(app){
  app.component('CustomPage', Pagination)
  app.component('UploadImage', UploadImage)
}
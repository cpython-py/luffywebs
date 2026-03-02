/*
 * @Author: cpython-py zero888_666@qq.com
 * @Date: 2026-03-03 01:19:48
 * @LastEditors: cpython-py zero888_666@qq.com
 * @LastEditTime: 2026-03-03 01:21:51
 * @FilePath: \daima\luffywebs\src\router\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Vue from 'vue'
import Router from 'vue-router'
import Home from '@/components/Home'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    }
  ]
})

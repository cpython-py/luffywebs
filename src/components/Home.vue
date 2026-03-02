<!--
 * @Author: cpython-py zero888_666@qq.com
 * @Date: 2026-03-03 01:21:24
 * @LastEditors: cpython-py zero888_666@qq.com
 * @LastEditTime: 2026-03-03 02:33:02
 * @FilePath: \daima\luffywebs\src\components\Home.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->

<template>
    <div class="home">
        <Header></Header>
        <Banner></Banner>
        <Footer></Footer>
    </div>
</template>

<script>
import Header from './common/Header.vue'
import Banner from './common/Banner.vue'
import Footer from './common/Footer.vue'


export default {
    components: {
        Header,
        Banner,
        Footer,
    }
}
</script>

<style scoped>

</style>
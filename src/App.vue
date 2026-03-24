<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router';

const route = useRoute();

const menuItems = [
  { to: '/', label: '首页' },
  { to: '/catalog', label: '商城' },
  { to: '/orders', label: '订单' },
  { to: '/profile', label: '我的' }
];
</script>

<template>
  <div class="app-shell">
    <div class="bg-shape shape-a"></div>
    <div class="bg-shape shape-b"></div>
    <div class="bg-shape shape-c"></div>

    <header class="top-nav">
      <div class="brand-block">
        <span class="brand-dot"></span>
        <span class="brand-name">KeyPop</span>
      </div>
      <nav class="menu">
        <RouterLink
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          class="menu-link"
          :class="{ active: route.path === item.to }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </header>

    <main class="content-wrap">
      <RouterView />
    </main>
  </div>
</template>

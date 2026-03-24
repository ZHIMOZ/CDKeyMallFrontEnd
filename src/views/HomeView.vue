<script setup>
import { onMounted, ref } from 'vue';
import { fetchFeaturedGames } from '../services/gameService';

const highlights = [
  { title: '闪电发货', desc: '付款后自动发放CDKey，几秒钟就到手。' },
  { title: '正版保障', desc: '精选平台与发行商渠道，放心购买。' },
  { title: '活动不停', desc: '新人礼包、限时折扣、节日特惠持续更新。' }
];

const hotGames = ref([]);
const loading = ref(false);
const errorText = ref('');

function formatPrice(price) {
  return `¥${price}`;
}

async function loadFeaturedGames() {
  loading.value = true;
  errorText.value = '';
  try {
    hotGames.value = await fetchFeaturedGames(3);
  } catch (error) {
    hotGames.value = [];
    errorText.value = '推荐游戏加载失败，请检查后端接口。';
    console.error(error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadFeaturedGames();
});
</script>

<template>
  <section class="hero card slide-in">
    <p class="hero-kicker">今天玩点什么</p>
    <h1>买 CDKey，像点奶茶一样轻松</h1>
    <p class="hero-desc">
      这是一个演示版前端框架，先把整体布局和视觉风格跑通，后续我们再逐步接入真实数据与支付流程。
    </p>
    <div class="hero-actions">
      <button class="btn btn-primary">去逛商城</button>
      <button class="btn btn-ghost">查看新人福利</button>
    </div>
  </section>

  <section class="grid-three stagger-area">
    <article
      v-for="(item, idx) in highlights"
      :key="item.title"
      class="card feature-card"
      :style="{ animationDelay: `${idx * 120}ms` }"
    >
      <h3>{{ item.title }}</h3>
      <p>{{ item.desc }}</p>
    </article>
  </section>

  <section class="card">
    <div class="section-title-row">
      <h2>热门推荐</h2>
      <a href="#">更多</a>
    </div>

    <div v-if="loading" class="placeholder-box">正在加载推荐游戏...</div>

    <div v-else-if="errorText" class="placeholder-box">{{ errorText }}</div>

    <div v-else class="game-grid">
      <article v-for="game in hotGames" :key="game.id" class="game-card">
        <div class="game-cover-wrap">
          <img :src="game.cover" :alt="game.title" class="game-cover" />
        </div>
        <div class="game-meta">
          <h4>{{ game.title }}</h4>
          <p>{{ game.platform }} · {{ game.genre }}</p>
        </div>
        <div class="price-row">
          <span class="discount">热销</span>
          <strong>{{ formatPrice(game.price) }}</strong>
        </div>
        <button class="btn btn-ghost game-btn">查看详情</button>
      </article>
    </div>

    <p class="image-tip">提示：后端返回 cover/image 字段即可显示真实封面，不传时会使用默认占位图。</p>
  </section>

  <section class="card banner-card">
    <div class="banner-text">
      <h2>专区活动预留位</h2>
      <p>这里可以放节日活动、首发游戏专题或限时闪购。右侧保留了宣传图位。</p>
    </div>
    <div class="banner-image-slot">
      <img src="/images/game-placeholder.svg" alt="活动图片占位" class="banner-image" />
    </div>
  </section>
</template>

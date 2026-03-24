<script setup>
import { computed, onMounted, ref } from 'vue';
import { fetchGames } from '../services/gameService';

const tabs = ['全部', 'Steam', 'Epic', 'Origin', 'XGP'];
const priceRanges = [
  { label: '全部价格', value: 'all' },
  { label: '100 以内', value: '0-100' },
  { label: '100-200', value: '100-200' },
  { label: '200+', value: '200+' }
];

const keyword = ref('');
const activeTab = ref('全部');
const activePriceRange = ref('all');
const loading = ref(false);
const products = ref([]);
const selectedGame = ref(null);
const errorText = ref('');

const hasData = computed(() => products.value.length > 0);

function formatPrice(price) {
  return `¥${price}`;
}

function getDiscountText(item) {
  const ratio = Math.round((1 - item.price / item.originalPrice) * 100);
  return ratio > 0 ? `-${ratio}%` : '-';
}

async function loadProducts() {
  loading.value = true;
  errorText.value = '';
  try {
    products.value = await fetchGames({
      keyword: keyword.value,
      platform: activeTab.value,
      priceRange: activePriceRange.value
    });
  } catch (error) {
    products.value = [];
    errorText.value = '商品加载失败，请检查后端接口是否可用。';
    console.error(error);
  } finally {
    loading.value = false;
  }
}

function selectTab(tab) {
  activeTab.value = tab;
  loadProducts();
}

function selectPriceRange(range) {
  activePriceRange.value = range;
  loadProducts();
}

function handleSearch() {
  loadProducts();
}

function openDetail(item) {
  selectedGame.value = item;
}

function closeDetail() {
  selectedGame.value = null;
}

onMounted(() => {
  loadProducts();
});
</script>

<template>
  <section class="card slide-in">
    <h2>商城</h2>
    <p class="muted-text">当前已改为后端 API 请求，支持按筛选条件动态查询。</p>

    <div class="filters-wrap">
      <div class="search-box">
        <input
          v-model="keyword"
          type="text"
          class="search-input"
          placeholder="搜索游戏名，例如：Cyberpunk"
          @keyup.enter="handleSearch"
        />
        <button class="btn btn-primary" @click="handleSearch">搜索</button>
      </div>

      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab"
          class="chip"
          :class="{ active: activeTab === tab }"
          @click="selectTab(tab)"
        >
          {{ tab }}
        </button>
      </div>

      <div class="tabs tabs-tight">
        <button
          v-for="item in priceRanges"
          :key="item.value"
          class="chip"
          :class="{ active: activePriceRange === item.value }"
          @click="selectPriceRange(item.value)"
        >
          {{ item.label }}
        </button>
      </div>
    </div>

    <div v-if="loading" class="placeholder-box">正在加载商品...</div>

    <div v-else-if="errorText" class="placeholder-box">{{ errorText }}</div>

    <div v-else-if="hasData" class="catalog-grid">
      <article v-for="item in products" :key="item.id" class="catalog-card">
        <div class="game-cover-wrap small">
          <img :src="item.cover" :alt="item.title" class="game-cover" />
        </div>
        <div class="catalog-meta">
          <h4>{{ item.title }}</h4>
          <p>{{ item.platform }} · {{ item.genre }}</p>
        </div>
        <div class="catalog-right">
          <strong>{{ formatPrice(item.price) }}</strong>
          <span>{{ item.stock }}</span>
        </div>
        <div class="price-row compact">
          <span class="discount">{{ getDiscountText(item) }}</span>
          <span class="origin-price">原价 {{ formatPrice(item.originalPrice) }}</span>
        </div>
        <div class="action-row">
          <button class="btn btn-ghost" @click="openDetail(item)">查看详情</button>
          <button class="btn btn-primary">立即购买</button>
        </div>
      </article>
    </div>

    <div v-else class="placeholder-box">未匹配到游戏，换个关键词试试看。</div>
  </section>

  <section v-if="selectedGame" class="detail-mask" @click.self="closeDetail">
    <article class="detail-panel slide-in">
      <button class="modal-close" @click="closeDetail">关闭</button>
      <div class="detail-cover">
        <img :src="selectedGame.cover" :alt="selectedGame.title" class="game-cover" />
      </div>
      <div class="detail-content">
        <h3>{{ selectedGame.title }}</h3>
        <p class="muted-text">{{ selectedGame.summary }}</p>
        <div class="detail-grid">
          <p><strong>平台：</strong>{{ selectedGame.platform }}</p>
          <p><strong>类型：</strong>{{ selectedGame.genre }}</p>
          <p><strong>区服：</strong>{{ selectedGame.region }}</p>
          <p><strong>激活：</strong>{{ selectedGame.activation }}</p>
        </div>
        <div class="tag-row">
          <span v-for="tag in selectedGame.tags" :key="tag" class="tag-pill">{{ tag }}</span>
        </div>
        <div class="detail-footer">
          <strong>{{ formatPrice(selectedGame.price) }}</strong>
          <button class="btn btn-primary">加入购物车</button>
        </div>
      </div>
    </article>
  </section>
</template>

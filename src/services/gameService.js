const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

function buildUrl(path, params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return;
    }

    query.set(key, String(value));
  });

  const queryStr = query.toString();
  const base = `${API_BASE_URL}${path}`;
  return queryStr ? `${base}?${queryStr}` : base;
}

async function requestJson(path, params) {
  const response = await fetch(buildUrl(path, params), {
    method: 'GET'
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

function pickArrayPayload(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && Array.isArray(payload.data)) {
    return payload.data;
  }

  if (payload && Array.isArray(payload.items)) {
    return payload.items;
  }

  return [];
}

function normalizeTags(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags;
  }

  if (typeof rawTags === 'string' && rawTags.trim().length > 0) {
    return rawTags.split(',').map((tag) => tag.trim()).filter(Boolean);
  }

  return [];
}

function normalizeGame(raw = {}) {
  return {
    id: raw.id ?? raw.gameId ?? Math.random().toString(36).slice(2),
    title: raw.title ?? raw.name ?? '未命名游戏',
    platform: raw.platform ?? '未知平台',
    genre: raw.genre ?? raw.category ?? '未分类',
    price: Number(raw.price ?? raw.salePrice ?? 0),
    originalPrice: Number(raw.originalPrice ?? raw.listPrice ?? raw.price ?? 0),
    stock: raw.stock ?? raw.stockStatus ?? '未知',
    cover: raw.cover ?? raw.image ?? raw.coverUrl ?? '/images/game-placeholder.svg',
    region: raw.region ?? '未知',
    activation: raw.activation ?? raw.activationMethod ?? '待确认',
    tags: normalizeTags(raw.tags),
    summary: raw.summary ?? raw.description ?? ''
  };
}

export async function fetchGames(params = {}) {
  const { keyword = '', platform = '全部', priceRange = 'all' } = params;

  const payload = await requestJson('/api/games', {
    keyword: keyword.trim(),
    platform: platform === '全部' ? '' : platform,
    priceRange: priceRange === 'all' ? '' : priceRange
  });

  return pickArrayPayload(payload).map(normalizeGame);
}

export async function fetchFeaturedGames(limit = 3) {
  const payload = await requestJson('/api/games/featured', { limit });
  return pickArrayPayload(payload).map(normalizeGame);
}

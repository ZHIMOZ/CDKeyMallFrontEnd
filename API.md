# CDKey Mall Frontend API 文档

## 1. 基础说明

- 文档版本：v1
- 适用范围：当前前端代码实际调用的接口
- 基础地址：`VITE_API_BASE_URL`
- 请求方式：当前均为 `GET`
- 调用封装位置：`src/services/gameService.js`

### 1.1 环境变量

在项目根目录 `.env` 中配置：

```env
VITE_API_BASE_URL=http://localhost:8080
```

最终请求 URL 规则：

- `完整URL = VITE_API_BASE_URL + 接口路径 + 查询参数`
- 若参数值为空字符串、`null`、`undefined`，前端不会拼接该参数。

---

## 2. 接口清单

1. `GET /api/games`：商城列表（支持搜索与筛选）
2. `GET /api/games/featured`：首页热门推荐

---

## 3. 统一返回解析规则

前端支持以下三种响应体结构：

1. 直接返回数组

```json
[
  { "id": 1, "title": "Black Myth: Wukong" }
]
```

2. 包装在 `data`

```json
{
  "data": [
    { "id": 1, "title": "Black Myth: Wukong" }
  ]
}
```

3. 包装在 `items`

```json
{
  "items": [
    { "id": 1, "title": "Black Myth: Wukong" }
  ]
}
```

如果状态码不是 2xx，前端会抛错并在页面显示“加载失败”提示。

---

## 4. 接口详情

## 4.1 获取游戏列表

- 路径：`/api/games`
- 方法：`GET`
- 用途：商城页商品列表、筛选、搜索

### Query 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| keyword | string | 否 | 关键词搜索，匹配游戏名 |
| platform | string | 否 | 平台筛选；当选择“全部”时前端不传该参数 |
| priceRange | string | 否 | 价格区间筛选；支持值：`0-100`、`100-200`、`200+` |

### 请求示例

```http
GET /api/games?keyword=cyberpunk&platform=Steam&priceRange=100-200
```

### 单个游戏对象字段（后端建议返回）

| 字段名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number/string | 推荐 | 游戏唯一标识 |
| title | string | 推荐 | 游戏标题 |
| platform | string | 推荐 | 平台，如 Steam/Epic/XGP |
| genre | string | 推荐 | 类型，如 动作/开放世界 |
| price | number | 推荐 | 当前售价 |
| originalPrice | number | 推荐 | 原价 |
| stock | string | 推荐 | 库存状态，如 有货/少量 |
| cover | string | 推荐 | 封面图 URL |
| region | string | 可选 | 区服信息 |
| activation | string | 可选 | 激活方式 |
| tags | string[]/string | 可选 | 标签数组，或逗号分隔字符串 |
| summary | string | 可选 | 简介 |

### 字段兼容映射（前端已支持）

- `title` 兼容 `name`
- `genre` 兼容 `category`
- `price` 兼容 `salePrice`
- `originalPrice` 兼容 `listPrice`
- `stock` 兼容 `stockStatus`
- `cover` 兼容 `image`、`coverUrl`
- `activation` 兼容 `activationMethod`
- `summary` 兼容 `description`
- `id` 兼容 `gameId`

---

## 4.2 获取热门推荐

- 路径：`/api/games/featured`
- 方法：`GET`
- 用途：首页热门推荐区

### Query 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| limit | number | 否 | 返回条数，当前前端默认传 3 |

### 请求示例

```http
GET /api/games/featured?limit=3
```

### 返回体

与“获取游戏列表”一致，支持三种数组包装形式，单项字段结构相同。

---

## 5. 后端联调建议

1. 封面地址尽量返回可直接访问的绝对 URL，避免静态资源跨域问题。
2. `price`、`originalPrice` 建议返回 number，避免前端二次转换误差。
3. 若 `tags` 返回 string，建议使用英文逗号分隔，前端会自动拆分。
4. 若需要分页，可扩展为：
   - 请求参数：`page`、`pageSize`
   - 返回结构：`{ data: [], total: number }`

---

## 6. 变更记录

- 2026-03-24：初版，依据当前前端实际调用生成。

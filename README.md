# Bilibili-AdBlock

Bilibili iOS 首页推荐与开屏广告过滤规则，基于已采集的 HAR 响应结构整理。

## 支持平台

- **Quantumult X**：根目录的 `Bilibili.conf`。
- **ProjectClash Clash Client（iOS/iPadOS）**：推荐使用原生模块 `Clash/Bilibili-AdBlock.module`；也提供 Quantumult X 兼容格式 `Clash/Bilibili.conf`。

两个入口共用根目录的 `bilibili_ad.js`，避免维护两套过滤算法。

## 处理接口

| 接口 | 处理内容 |
|---|---|
| `/x/v2/feed/index` | 首页推荐流广告 |
| `/x/v2/splash/show` | 当前开屏广告 |
| `/x/v2/splash/list` | 开屏预加载与排期广告 |

## 过滤原则

首页推荐删除以下已观察到的广告特征：

- `ad_info.is_ad === true`
- `card_goto === "ad_av"`
- `card_goto === "ad_inline_av"`

开屏只删除素材或排期自身明确标记为广告的项目。脚本不会清空整个 `show`、`list` 或 `keep_ids`，以降低误删正常内容的风险。

## Quantumult X 安装

1. 进入 Quantumult X「设置 → 重写 → 引用」。
2. 添加：

   `https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Bilibili.conf`

3. 启用引用，确保 MitM 已开启、证书已安装并完全信任。
4. 关闭其他处理相同接口的旧规则后，重新打开 Bilibili。

## ProjectClash Clash iOS 安装

**推荐原生模块：**

`https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Clash/Bilibili-AdBlock.module`

详细步骤见 [Clash/README.md](Clash/README.md)。

也可导入兼容格式：

`https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Clash/Bilibili.conf`

Clash 官方文档确认 iPhone/iPad 从 1.0.13 起支持 Modules；原生模块可在 [Script] 中声明 http-response 脚本，并通过 [MITM] 指定 HTTPS 解密域名。Quantumult X .conf 导入仅应用 [rewrite_local]、[mitm] 等本地段，远程资源引用不会自动获取，因此项目提供独立的兼容入口。

## 重要说明

- 修改 HTTPS 响应需要启用客户端 HTTPS Decryption 并信任其证书。
- Bilibili API 结构可能随 App 版本变化；规则以当前已有 HAR 样本中的字段为依据，不能保证覆盖所有广告形式。
- 如果响应解析失败，脚本不修改原始响应。
- 脚本不读取或输出 Cookie、Authorization 或登录 Token。

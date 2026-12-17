# Bilibili-AdBlock

基于 Bilibili iOS HAR 响应结构维护的去广告脚本，提供 Quantumult X 和 ProjectClash iOS Clash Client 两种导入入口。

## 处理范围

- 首页推荐：`/x/v2/feed/index`
  - 删除 `ad_info.is_ad === true`
  - 删除 HAR 中观察到的 `card_goto === "ad_av"`、`"ad_inline_av"`
- 开屏展示：`/x/v2/splash/show`
- 开屏预加载：`/x/v2/splash/list`
  - 仅删除对象自身或其 `splash_content` 中明确标记 `is_ad === true` 的项目
  - 保留未明确标记为广告的排期、素材和 `keep_ids`

本项目不处理会员、播放画质、地区限制，也不主动屏蔽普通 Banner。广告字段随 Bilibili 接口变化，实际效果需要结合当前客户端 HAR 验证。

## Quantumult X

订阅地址：

`https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Bilibili.conf`

1. 进入 Quantumult X「设置 → 重写 → 引用」并添加上述地址。
2. 启用引用，避免与其他处理相同接口的旧规则重复运行。
3. 开启 MitM，安装并完全信任 Quantumult X 证书。
4. 完全退出 Bilibili 后重新打开测试。

## ProjectClash iOS Clash Client

Clash 客户端官方兼容说明支持将 Quantumult X 格式的 `.conf` / `.snippet` 资源作为模块导入。为此，本仓库提供单独的 Clash 入口文件：

`https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Clash/Bilibili.conf`

1. 打开 Clash 的「模块」页面。
2. 点击添加模块，粘贴上面的 Clash 专用地址。
3. 添加并启用模块。
4. 在模块/HTTPS 解密设置中启用 HTTPS 解密，安装 Clash 证书，并在 iOS「设置 → 通用 → 关于本机 → 证书信任设置」中完全信任。
5. 确认模块详情没有显示脚本被跳过；完全退出 Bilibili 后重新打开测试。

说明：
- Clash 专用入口采用 `[rewrite_local]` 和 `[mitm]` 段，供该客户端按 Quantumult X 兼容格式导入。
- 两个入口共用根目录的 `bilibili_ad.js`，但分别声明各自的规则语法。
- 不要同时启用 Quantumult X 和 Clash 对同一设备流量执行的重复规则。
- GitHub Raw 地址是公开资源，不需要 GitHub 登录。

## 验证建议

分别检查普通视频、广告卡片、直播卡片、普通 Banner、开屏素材和缓存行为。当前脚本只按已观察到的广告标记过滤；如果接口结构改变或广告没有明确标记，需要提供新的 HAR 响应样本再调整。

# Clash iOS 模块

适用于 ProjectClash/Clash-Client。推荐使用原生模块；另提供 Quantumult X 兼容格式作为备用导入方式。

## 推荐安装：原生模块

模块地址：

`https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Clash/Bilibili-AdBlock.module`

1. 打开 Clash，在 iPhone 首页点击当前 Profile 名称，进入 Profile Center。
2. 点击 Modules。
3. 点击右上角「+」→ Link。
4. 粘贴上面的模块地址，点击 Add。
5. 确认 Bilibili-AdBlock 已启用。
6. 如果 Modules 页面显示 Install Certificate，点击并按提示安装 Clash Module Certificate。
7. 按 iOS 提示安装描述文件后，前往「设置 → 通用 → 关于本机 → 证书信任设置」，开启 Clash Module Certificate 的完全信任。
8. 返回 Clash，在 Modules 页面确认 HTTPS Decryption 已开启且 Certificate 状态为 Ready。
9. 完全退出 Bilibili 后重新打开，分别测试首页推荐和开屏。

## 备用安装：Quantumult X 兼容格式

模块地址：

`https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Clash/Bilibili.conf`

在 Clash → Profile Center → Modules →「+」→ Link 中粘贴该地址并添加。检查模块详情中的 Rewrites、Scripts 和 Skipped，确认响应脚本规则没有被跳过。

## 过滤范围

- `/x/v2/feed/index`：删除 `ad_info.is_ad === true`、`card_goto === "ad_av"`、`card_goto === "ad_inline_av"` 的推荐项目。
- `/x/v2/splash/show`：删除素材或排期自身明确标记为广告的项目。
- `/x/v2/splash/list`：删除明确标记为广告的预加载素材及排期。

脚本不会清空整个 `show`、`list` 或 `keep_ids`，以降低误删正常内容的风险。未标记广告的项目会保留。

## 排错

- 打开模块详情，检查 Scripts 与 Skipped，确认脚本已下载且没有被跳过。
- 确认 HTTPS Decryption 已开启，Certificate 状态为 Ready。
- 在 Activity → Logs 中开启 Record Logs，搜索 `[Bilibili-AdBlock]`。
- 确认设备可以访问 `raw.githubusercontent.com`。
- 避免同时启用其他会改写相同 B 站接口的脚本，以免响应互相覆盖。

## 隐私

脚本只读取请求 URL 和 JSON 响应体，不读取或输出 Cookie、Authorization 或登录 Token。HTTPS 解密由设备上的 Clash 本地执行。

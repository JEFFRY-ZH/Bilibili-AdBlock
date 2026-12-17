# Clash iOS 模块

适用于 ProjectClash/Clash-Client 的 Quantumult X 兼容模块。

模块地址：

https://raw.githubusercontent.com/JEFFRY-ZH/Bilibili-AdBlock/main/Clash/Bilibili.conf

## 安装

1. 打开 Clash，点击首页左上角的配置名称，进入配置中心。
2. 进入「模块」页面，点击右上角「添加模块」。
3. 选择 Link，粘贴上面的模块地址，点击 Add。
4. 确认模块已启用。
5. 在模块页安装 Clash Module Certificate。
6. 前往 iOS「设置 → 通用 → VPN 与设备管理」安装证书描述文件（如果系统提示）。
7. 前往「设置 → 通用 → 关于本机 → 证书信任设置」，开启 Clash Module Certificate 的完全信任。
8. 返回 Clash，确认 HTTPS Decryption 已开启，Certificate 状态为 Ready。
9. 完全退出 Bilibili 后重新打开测试。

## 模块做什么

模块采用 Clash 官方支持导入的 Quantumult X .conf 兼容格式，包含：
- [rewrite_local]：匹配首页推荐、当前开屏和开屏预加载接口，并运行公共响应脚本。
- [mitm]：声明需要 HTTPS 解密的 app.bilibili.com。
- 脚本从 GitHub Raw 加载仓库根目录的 bilibili_ad.js。

## 排错

- 在模块详情中查看内容是否出现在 Rewrites / Scripts，而不是 Skipped。
- 确认 HTTPS Decryption 已开启且证书状态为 Ready。
- 如脚本未执行，检查 Activity → Logs 中的脚本日志。
- 确认设备能够访问 raw.githubusercontent.com。
- 如仍有广告，请导出对应接口 HAR，核对响应字段是否变化。

## 官方文档

https://clash.md/guide/compatibility
https://clash.md/guide/modules

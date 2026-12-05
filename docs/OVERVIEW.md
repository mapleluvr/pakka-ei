# Pakka environment infrastructure

独立的环境能力与资源生命周期服务。当前产品见 [product](state/product.md)、[MXC 文件契约](state/mxc-files.md)；使用见 [README](../README.md)、[文件指南](guides/MXC-FILES.md)，复跑见[开发指南](guides/DEVELOPMENT.md)。

文件组件已完成，当前没有新增实施计划。后续候选包括命令及后代进程收尾、持久 owner 管理、跨根 hardlink 授权模型，以及 Pakka 初始化取消、缓存环境健康和恢复时取得失败路径；这些均未由文件组件验收证明。采用边界与固定结果见[形成记录](changes/2026-11-05-persistent-files.md)及其 verification；本机候选细节接续 `.temp/active-plan.md`。

```yaml
验证底座: npm test；CLI 身份由源码与锁文件固定，性能按 npm run benchmark 单独核验
压缩键与活前提判据: 产品与文件服务两份 state；保留硬链接、失败收尾、上游接缝与实测限制
临时区退场边界: 迁出待决条件后直删调查、源码副本和过程输出；固定 verification 原样保留
```

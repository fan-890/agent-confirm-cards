# 智能体确认卡片组件库（Agent Confirm Cards）

一套简洁现代、零依赖的纯前端 UI 组件库（HTML + CSS + JS），专门用于 AI 智能体在执行敏感操作前向用户发起人工确认。

## 功能与组件列表

- **风险等级标签**：内置低风险（绿色）、中风险（橙色）、高风险（红色）三种样式。
- **操作按钮组**：包含「批准」「拒绝」「查看详情 / 收起详情」三种语义按钮，支持禁用态与点击反馈。
- **可展开详情面板**：点击「查看详情」平滑切换展示工具名与具体参数。
- **完整状态管理**：支持待确认（`pending`）、已批准（`approved`）、已拒绝（`rejected`）三种视觉状态与回调事件。
- **演示页一览**：打开 `index.html` 即可同时体验交互演示区和全状态静态预览。

## 运行方法

1. 下载或克隆本项目。
2. 直接双击 `index.html`，用任意现代浏览器打开即可查看所有组件状态并交互体验。

## 在其他页面中引入组件

```html
<link rel="stylesheet" href="./confirm-card.css" />
<div id="myContainer"></div>
<script src="./confirm-card.js"></script>
<script>
  createConfirmCard(document.getElementById("myContainer"), {
    title: "删除临时文件",
    description: "智能体准备清理缓存目录。",
    risk: "high", // 'low' | 'medium' | 'high'
    details: "tool: delete_directory\ntarget: ./tmp",
    onApprove: (item) => console.log("已批准", item),
    onReject: (item) => console.log("已拒绝", item)
  });
</script>
```

## 截图展示

> 提示：打开 `index.html` 截取组件演示页，保存为 `screenshots/demo.png`，下面图片就会在 GitHub 页面自动显示。

![组件库演示页](screenshots/demo.png)

## 文件结构

```text
agent-confirm-cards/
├── confirm-card.css     # 组件样式表（含风险标签、卡片、按钮与状态样式）
├── confirm-card.js      # 组件逻辑（零依赖原生 JS，含中文注释）
├── index.html           # 全状态组件演示页
├── screenshots/         # 截图目录（放 demo.png）
└── README.md            # 项目说明文档
```

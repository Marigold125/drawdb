// 引入 ReactDOM，用于渲染 React 应用
import ReactDOM from "react-dom/client";

// 引入 Semi UI 的 LocaleProvider 组件，用于提供本地化的语言支持
import { LocaleProvider } from "@douyinfe/semi-ui";

// 引入 Vercel Analytics 组件，用于收集应用的使用数据并发送到 Vercel 平台进行分析
import { Analytics } from "@vercel/analytics/react";

// 引入 Vercel Speed Insights 组件，用于分析应用的性能，包括加载速度、响应时间等
import { SpeedInsights } from "@vercel/speed-insights/react";

// 引入主应用组件，它是应用的核心部分，负责渲染应用的界面和处理业务逻辑
import App from "./App.jsx";

// 引入 Semi UI 提供的英语语言包，这个包包含了 UI 组件需要使用的所有文本信息
import en_US from "@douyinfe/semi-ui/lib/es/locale/source/en_US";

// 引入全局样式文件，定义了应用的基础样式，确保 UI 的一致性
import "./index.css";

// 引入国际化配置文件，初始化应用的 i18n 设置。此文件可能包含应用支持的其他语言和地区设置
import "./i18n/i18n.js";

// 获取 DOM 元素 root，它是应用的挂载点。通过 ID 获取页面中对应的 DOM 元素
const root = ReactDOM.createRoot(document.getElementById("root"));

// 渲染应用到指定的 DOM 元素中。此处使用了 React 18 新的 `createRoot` API
root.render(
  <LocaleProvider locale={en_US}>  {/* 提供语言环境（这里使用英语 - en_US） */}
    <App />  {/* 渲染主应用组件 */}
    <Analytics />  {/* 添加 Vercel Analytics 组件，收集用户行为数据，帮助开发者分析应用使用情况 */}
    <SpeedInsights />  {/* 添加 Vercel Speed Insights 组件，监控应用的加载时间和性能，帮助优化用户体验 */}
  </LocaleProvider>,
);



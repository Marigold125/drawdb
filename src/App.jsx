// 引入 React Router DOM 的相关组件和 Hook，用于路由管理和页面跳转
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// 引入 useLayoutEffect Hook 用于在页面渲染后执行副作用操作
import { useLayoutEffect } from "react";

// 引入各个页面组件
import Editor from "./pages/Editor";
import BugReport from "./pages/BugReport";
import Templates from "./pages/Templates";
import LandingPage from "./pages/LandingPage";
import NotFound from "./pages/NotFound";

// 引入全局状态提供者，用于提供应用级别的设置上下文
import SettingsContextProvider from "./context/SettingsContext";

// 应用的根组件，负责路由配置和全局设置的上下文提供
export default function App() {
  return (
    // SettingsContextProvider 包裹整个应用，提供全局设置上下文
    <SettingsContextProvider>
      {/* BrowserRouter 提供路由管理，允许应用通过 URL 进行页面导航 */}
      <BrowserRouter>
        {/* RestoreScroll 组件用于每次路由变化时恢复页面滚动位置 */}
        <RestoreScroll />
        {/* Routes 组件包含多个 Route，每个 Route 定义了 URL 路径和对应的组件 */}
        <Routes>
          {/* 默认路由，访问根路径时加载 LandingPage 组件 */}
          <Route path="/" element={<LandingPage />} />
          {/* 编辑器页面，访问 /editor 路径时加载 Editor 组件 */}
          <Route path="/editor" element={<Editor />} />
          {/* Bug 报告页面，访问 /bug-report 路径时加载 BugReport 组件 */}
          <Route path="/bug-report" element={<BugReport />} />
          {/* 模板页面，访问 /templates 路径时加载 Templates 组件 */}
          <Route path="/templates" element={<Templates />} />
          {/* 匹配不到的路由，加载 NotFound 组件 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </SettingsContextProvider>
  );
}

// RestoreScroll 组件用于每次路由变化时恢复页面的滚动位置
function RestoreScroll() {
  // 使用 useLocation 获取当前路由的路径
  const location = useLocation();

  // 使用 useLayoutEffect Hook 确保页面每次路由变化后滚动到顶部
  useLayoutEffect(() => {
    // 滚动到页面顶部
    window.scroll(0, 0);
  }, [location.pathname]);  // 依赖项是 pathname，表示每次路径发生变化时都会触发滚动

  return null; // 此组件不渲染任何 DOM 元素
}

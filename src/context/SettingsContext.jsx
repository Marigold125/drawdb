import { createContext, useEffect, useState } from "react";
import { tableWidth } from "../data/constants";

// 定义应用的默认设置
const defaultSettings = {
  strictMode: false,            // 严格模式，控制一些操作是否更加严格（比如字段类型等）
  showFieldSummary: true,       // 是否显示字段摘要
  showGrid: true,               // 是否显示网格线
  snapToGrid: false,            // 是否启用对齐网格，决定元素是否自动对齐到网格
  showDataTypes: true,          // 是否显示数据类型
  mode: "light",                // 主题模式，默认为 light（浅色模式）
  autosave: true,               // 是否启用自动保存功能
  showCardinality: true,        // 是否显示关联表的基数（比如1对多，多对多等）
  showRelationshipLabels: true, // 是否显示关系标签
  tableWidth: tableWidth,       // 表格宽度，使用从常量中导入的默认宽度
  showDebugCoordinates: false,  // 是否显示调试坐标，通常用于开发调试时
};

// 创建 SettingsContext，默认值为 defaultSettings
export const SettingsContext = createContext(defaultSettings);

export default function SettingsContextProvider({ children }) {
  // 设置状态，初始化为默认设置
  const [settings, setSettings] = useState(defaultSettings);

  // 从本地存储加载设置，优先使用存储的设置值
  useEffect(() => {
    const storedSettings = localStorage.getItem("settings");
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));  // 如果有存储的设置，则更新状态
    }
  }, []);  // 空数组确保只在组件首次挂载时执行

  // 监听设置中的 mode 变化，动态更新文档的 theme-mode 属性来切换主题
  useEffect(() => {
    document.body.setAttribute("theme-mode", settings.mode);
  }, [settings.mode]);  // 每当 settings.mode 改变时执行

  // 每当设置发生变化时，将更新后的设置存储到本地存储
  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);  // 每次 settings 更新时执行

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children} {/* 渲染子组件，并提供 settings 和 setSettings 作为上下文 */}
    </SettingsContext.Provider>
  );
}


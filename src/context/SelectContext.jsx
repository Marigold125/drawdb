import { createContext, useState } from "react";
import { ObjectType, Tab } from "../data/constants";

// 创建一个上下文，用于在应用中共享选择的元素和批量选择的元素
export const SelectContext = createContext(null);

export default function SelectContextProvider({ children }) {
  // selectedElement 保存当前选中的元素及其相关状态
  const [selectedElement, setSelectedElement] = useState({
    element: ObjectType.NONE,   // 当前选中的元素类型，默认没有选中任何元素
    id: -1,                     // 当前选中的元素 ID，默认是 -1，表示没有选中的元素
    openDialogue: false,        // 控制对话框是否打开
    openCollapse: false,        // 控制是否展开/折叠
    currentTab: Tab.TABLES,     // 当前选中的标签页，默认是 Tab.TABLES
    open: false,                // 控制弹出框或侧边栏是否打开，主要用于侧边栏禁用时显示的弹出层
    openFromToolbar: false,     // 用于处理侧边栏禁用时的点击事件，确保能够正确触发 onClickOutside 事件
  });

  // bulkSelectedElements 保存批量选中的元素，初始为空数组
  const [bulkSelectedElements, setBulkSelectedElements] = useState([]);

  // 提供的上下文值，包括 selectedElement 和 bulkSelectedElements 的状态及其更新方法
  return (
    <SelectContext.Provider
      value={{
        selectedElement,               // 当前选中的元素状态
        setSelectedElement,            // 更新 selectedElement 状态的函数
        bulkSelectedElements,          // 批量选中的元素数组
        setBulkSelectedElements,       // 更新批量选中的元素数组的函数
      }}
    >
      {children}  {/* 渲染子组件 */}
    </SelectContext.Provider>
  );
}


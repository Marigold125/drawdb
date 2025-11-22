import { useContext } from "react";  // 引入 React 的 useContext Hook
import { DiagramContext } from "../context/DiagramContext";  // 引入 DiagramContext 上下文

/**
 * 自定义 Hook 用于获取 DiagramContext 中的值
 * 
 * 通过该 Hook，可以访问 DiagramContext 中存储的状态和方法，
 * 比如图表的表格、关系、数据库等数据，以及更新这些数据的函数。
 * 
 * @returns {Object} 返回 DiagramContext 中的值
 */
export default function useDiagram() {
  // 使用 useContext 获取 DiagramContext 中的值
  return useContext(DiagramContext);
}

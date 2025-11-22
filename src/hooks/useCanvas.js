import { useContext } from "react";  // 引入 React 的 useContext Hook
import { CanvasContext } from "../context/CanvasContext";  // 引入 CanvasContext 上下文

/**
 * 自定义 Hook 用于获取 CanvasContext 中的值
 * 
 * 该 Hook 提供了对 CanvasContext 中存储的画布相关数据和方法的访问，
 * 包括画布的尺寸、视口 (viewBox) 信息，以及坐标转换等功能。
 * 
 * @returns {Object} 返回 CanvasContext 中的状态和方法
 */
export default function useCanvas() {
  // 使用 useContext 获取 CanvasContext 中的值
  return useContext(CanvasContext);
}

import { useContext } from "react";  // 引入 React 的 useContext Hook
import { TransformContext } from "../context/TransformContext";  // 引入 TransformContext 上下文

/**
 * 自定义 Hook 用于获取 TransformContext 中的值
 * 
 * 该 Hook 提供了对 TransformContext 中存储的变换（如缩放、平移等）状态和方法的访问，
 * 使得组件可以访问和控制画布的变换（transform）信息，包括当前的缩放级别和画布平移坐标。
 * 
 * @returns {Object} 返回 TransformContext 中的状态和方法
 */
export default function useTransform() {
  // 使用 useContext 获取 TransformContext 中的值
  return useContext(TransformContext);
}


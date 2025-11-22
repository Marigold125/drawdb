import { useContext } from "react";  // 引入 React 的 useContext Hook
import { UndoRedoContext } from "../context/UndoRedoContext";  // 引入 UndoRedoContext 上下文

/**
 * 自定义 Hook 用于访问 UndoRedoContext 中的撤销和重做栈
 * 
 * 该 Hook 提供了对 UndoRedoContext 中存储的撤销栈（undoStack）和重做栈（redoStack）的访问，
 * 使得组件能够轻松地访问当前的撤销和重做状态，并调用相应的方法进行撤销或重做操作。
 * 
 * @returns {Object} 返回 UndoRedoContext 中的撤销栈、重做栈及其操作方法
 */
export default function useUndoRedo() {
  // 使用 useContext 获取 UndoRedoContext 中的值
  return useContext(UndoRedoContext);
}


import { createContext, useState } from "react";

// 创建一个上下文，用于共享撤销和重做操作的堆栈
export const UndoRedoContext = createContext({
  undoStack: [],         // 撤销操作的堆栈，存储历史操作
  setUndoStack: () => {}, // 更新撤销堆栈的函数
  redoStack: [],         // 重做操作的堆栈，存储被撤销的操作
  setRedoStack: () => {}, // 更新重做堆栈的函数
});

export default function UndoRedoContextProvider({ children }) {
  // undoStack 存储撤销操作的历史记录
  const [undoStack, setUndoStack] = useState([]);

  // redoStack 存储重做操作的历史记录
  const [redoStack, setRedoStack] = useState([]);

  return (
    <UndoRedoContext.Provider
      value={{
        undoStack,     // 撤销堆栈
        redoStack,     // 重做堆栈
        setUndoStack,  // 用于更新撤销堆栈的函数
        setRedoStack,  // 用于更新重做堆栈的函数
      }}
    >
      {children}  {/* 渲染子组件 */}
    </UndoRedoContext.Provider>
  );
}


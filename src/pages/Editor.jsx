// 引入各种上下文提供者，用于管理不同功能区域的全局状态
import LayoutContextProvider from "../context/LayoutContext"; // 用于布局相关的全局状态
import TransformContextProvider from "../context/TransformContext"; // 用于管理变换（如缩放、旋转）相关的状态
import TablesContextProvider from "../context/DiagramContext"; // 用于管理表格或图形的状态
import UndoRedoContextProvider from "../context/UndoRedoContext"; // 用于管理撤销和重做操作
import SelectContextProvider from "../context/SelectContext"; // 用于管理选择状态
import AreasContextProvider from "../context/AreasContext"; // 用于管理区域（例如，页面的不同部分）的状态
import NotesContextProvider from "../context/NotesContext"; // 用于管理笔记的状态
import TypesContextProvider from "../context/TypesContext"; // 用于管理类型相关的状态
import TasksContextProvider from "../context/TasksContext"; // 用于管理任务相关的状态
import SaveStateContextProvider from "../context/SaveStateContext"; // 用于管理保存状态的上下文
import EnumsContextProvider from "../context/EnumsContext"; // 用于管理枚举类型的全局状态

// 引入 WorkSpace 组件，作为编辑器的核心工作区
import WorkSpace from "../components/Workspace";

// 引入自定义 Hook `useThemedPage`，用于设置页面主题或其他页面相关设置
import { useThemedPage } from "../hooks";

// Editor 组件，用于展示编辑页面，并提供全局状态上下文的支持
export default function Editor() {
  // 使用自定义 Hook `useThemedPage` 来设置页面的主题或样式
  useThemedPage();

  return (
    // 使用多个上下文提供者来管理和传递不同的全局状态
    <LayoutContextProvider> {/* 提供布局相关的全局状态 */}
      <TransformContextProvider> {/* 提供变换（如缩放、旋转）相关的状态 */}
        <UndoRedoContextProvider> {/* 提供撤销和重做功能的上下文 */}
          <SelectContextProvider> {/* 提供选择状态的上下文 */}
            <TasksContextProvider> {/* 提供任务管理的上下文 */}
              <AreasContextProvider> {/* 提供区域相关的上下文 */}
                <NotesContextProvider> {/* 提供笔记管理的上下文 */}
                  <TypesContextProvider> {/* 提供类型管理的上下文 */}
                    <EnumsContextProvider> {/* 提供枚举类型的上下文 */}
                      <TablesContextProvider> {/* 提供表格或图形相关的上下文 */}
                        <SaveStateContextProvider> {/* 提供保存状态管理的上下文 */}
                          {/* 渲染 WorkSpace 组件，它作为编辑区域的核心部分 */}
                          <WorkSpace />
                        </SaveStateContextProvider>
                      </TablesContextProvider>
                    </EnumsContextProvider>
                  </TypesContextProvider>
                </NotesContextProvider>
              </AreasContextProvider>
            </TasksContextProvider>
          </SelectContextProvider>
        </UndoRedoContextProvider>
      </TransformContextProvider>
    </LayoutContextProvider>
  );
}

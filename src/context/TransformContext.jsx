import { createContext, useCallback, useState } from "react";

// 创建上下文，用于在应用中共享变换状态（例如缩放和平移）
export const TransformContext = createContext(null);

export default function TransformContextProvider({ children }) {
  // 用 useState 钩子创建一个状态来管理变换（缩放和位置）
  const [transform, setTransformInternal] = useState({
    zoom: 1,  // 默认缩放比例为 1
    pan: { x: 0, y: 0 },  // 默认平移位置为 (0, 0)
  });

  /**
   * setTransform 函数用于更新缩放和位置的状态。
   * 可以接受一个新的值或者一个更新当前状态的函数。
   * 函数会确保缩放值在 0.02 和 5 之间，并且确保平移坐标有效。
   * 
   * @type {typeof DrawDB.TransformContext["setTransform"]}
   */
  const setTransform = useCallback(
    (actionOrValue) => {
      // 辅助函数：限制数值在最小值和最大值之间
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      
      // 辅助函数：查找第一个有效的数字
      const findFirstNumber = (...values) =>
        values.find((value) => typeof value === "number" && !isNaN(value));

      // 更新 transform 状态
      setTransformInternal((prev) => {
        // 如果传入的是一个函数，则调用该函数并传入之前的状态值
        if (typeof actionOrValue === "function") {
          actionOrValue = actionOrValue(prev);
        }

        // 返回更新后的 transform 对象
        return {
          zoom: clamp(
            findFirstNumber(actionOrValue.zoom, prev.zoom, 1),  // 确保缩放值有效
            0.02,  // 最小缩放值
            5,     // 最大缩放值
          ),
          pan: {
            x: findFirstNumber(actionOrValue.pan?.x, prev.pan?.x, 0),  // 更新 x 坐标
            y: findFirstNumber(actionOrValue.pan?.y, prev.pan?.y, 0),  // 更新 y 坐标
          },
        };
      });
    },
    [setTransformInternal],  // 依赖于 setTransformInternal，确保它不发生变化时更新函数不会重新定义
  );

  // 提供 transform 和 setTransform 方法到上下文中，供子组件使用
  return (
    <TransformContext.Provider value={{ transform, setTransform }}>
      {children}  {/* 渲染子组件 */}
    </TransformContext.Provider>
  );
}


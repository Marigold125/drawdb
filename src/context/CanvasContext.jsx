import { useTransform } from "../hooks";  // 引入自定义的 hook 用于获取画布变换的状态
import { createContext, useCallback, useMemo, useRef, useState } from "react";  // 引入 React 相关的钩子函数
import { useEventListener, useResizeObserver } from "usehooks-ts";  // 引入自定义 hook：useEventListener 监听事件，useResizeObserver 监听尺寸变化

// 创建 CanvasContext 上下文
export const CanvasContext = createContext({
  canvas: {
    screenSize: {  // 画布的屏幕尺寸
      x: 0,
      y: 0,
    },
    viewBox: new DOMRect(),  // 视口（视图框）位置和大小
  },
  coords: {
    toDiagramSpace(coords) {  // 坐标转换：从屏幕空间转换到图形空间
      return coords;
    },
    toScreenSpace(coords) {  // 坐标转换：从图形空间转换到屏幕空间
      return coords;
    },
  },
  pointer: {
    spaces: {
      screen: {  // 鼠标指针在屏幕空间中的坐标
        x: 0,
        y: 0,
      },
      diagram: {  // 鼠标指针在图形空间中的坐标
        x: 0,
        y: 0,
      },
    },
    style: "default",  // 当前鼠标指针样式
    setStyle() {},  // 设置鼠标指针样式的方法
  },
});

// CanvasContextProvider 组件，负责提供 CanvasContext 的上下文
export function CanvasContextProvider({ children, ...attrs }) {
  const canvasWrapRef = useRef(null);  // 用于引用画布容器的 DOM 元素
  const { transform } = useTransform();  // 使用自定义 hook 获取画布的变换状态（平移和缩放）
  
  // 使用 useResizeObserver 来监听画布容器尺寸变化
  const canvasSize = useResizeObserver({
    ref: canvasWrapRef,
    box: "content-box",  // 监听的是内容区域的尺寸变化
  });

  // 计算屏幕尺寸
  const screenSize = useMemo(
    () => ({
      x: canvasSize.width ?? 0,  // 画布的宽度
      y: canvasSize.height ?? 0,  // 画布的高度
    }),
    [canvasSize.height, canvasSize.width],  // 依赖于 canvasSize 的变化
  );

  // 计算视口的大小：根据屏幕尺寸和缩放比例计算出视口的宽度和高度
  const viewBoxSize = useMemo(
    () => ({
      x: screenSize.x / transform.zoom,  // 视口宽度 = 屏幕宽度 / 缩放比例
      y: screenSize.y / transform.zoom,  // 视口高度 = 屏幕高度 / 缩放比例
    }),
    [screenSize.x, screenSize.y, transform.zoom],  // 依赖于 screenSize 和 transform.zoom
  );

  // 创建视口的 DOMRect 对象（包含视口的左上角坐标和宽高）
  const viewBox = useMemo(
    () =>
      new DOMRect(
        transform.pan.x - viewBoxSize.x / 2,  // 视口左上角 x 坐标
        transform.pan.y - viewBoxSize.y / 2,  // 视口左上角 y 坐标
        viewBoxSize.x,  // 视口宽度
        viewBoxSize.y,  // 视口高度
      ),
    [transform.pan.x, transform.pan.y, viewBoxSize.x, viewBoxSize.y],  // 依赖于 transform.pan 和 viewBoxSize
  );

  // 将屏幕坐标转换为图形空间坐标
  const toDiagramSpace = useCallback(
    (coord) => ({
      x:
        typeof coord.x === "number"
          ? (coord.x / screenSize.x) * viewBox.width + viewBox.left  // 根据屏幕比例计算图形空间的 x 坐标
          : undefined,
      y:
        typeof coord.y === "number"
          ? (coord.y / screenSize.y) * viewBox.height + viewBox.top  // 根据屏幕比例计算图形空间的 y 坐标
          : undefined,
    }),
    [
      screenSize.x,
      screenSize.y,
      viewBox.height,
      viewBox.left,
      viewBox.top,
      viewBox.width,
    ],  // 依赖于 screenSize 和 viewBox 的值
  );

  // 将图形空间坐标转换为屏幕坐标
  const toScreenSpace = useCallback(
    (coord) => ({
      x:
        typeof coord.x === "number"
          ? ((coord.x - viewBox.left) / viewBox.width) * screenSize.x  // 根据图形空间比例计算屏幕空间的 x 坐标
          : undefined,
      y:
        typeof coord.y === "number"
          ? ((coord.y - viewBox.top) / viewBox.height) * screenSize.y  // 根据图形空间比例计算屏幕空间的 y 坐标
          : undefined,
    }),
    [
      screenSize.x,
      screenSize.y,
      viewBox.height,
      viewBox.left,
      viewBox.top,
      viewBox.width,
    ],  // 依赖于 screenSize 和 viewBox 的值
  );

  // 定义鼠标指针的屏幕坐标
  const [pointerScreenCoords, setPointerScreenCoords] = useState({
    x: 0,
    y: 0,
  });

  // 计算鼠标指针在图形空间中的坐标
  const pointerDiagramCoords = useMemo(
    () => toDiagramSpace(pointerScreenCoords),
    [pointerScreenCoords, toDiagramSpace],  // 依赖于 pointerScreenCoords 和 toDiagramSpace
  );

  // 定义鼠标指针的样式
  const [pointerStyle, setPointerStyle] = useState("default");

  // 监听 pointerdown 和 pointermove 事件，更新鼠标指针的屏幕坐标
  /**
   * 处理指针移动事件
   * @param {PointerEvent} e
   */
  function detectPointerMovement(e) {
    const targetElm = /** @type {HTMLElement | null} */ (e.currentTarget);
    if (!e.isPrimary || !targetElm) return;  // 确保事件是主事件且目标元素存在

    const canvasBounds = targetElm.getBoundingClientRect();  // 获取画布的边界

    setPointerScreenCoords({
      x: e.clientX - canvasBounds.left,  // 计算指针在画布中的 x 坐标
      y: e.clientY - canvasBounds.top,   // 计算指针在画布中的 y 坐标
    });
  }

  // 绑定 pointerdown 事件监听器，处理触摸屏设备上的事件
  useEventListener("pointerdown", detectPointerMovement, canvasWrapRef);

  // 绑定 pointermove 事件监听器，处理指针移动事件
  useEventListener("pointermove", detectPointerMovement, canvasWrapRef);

  // 上下文的值，包含画布信息、坐标转换函数、指针信息等
  const contextValue = {
    canvas: {
      screenSize,  // 画布的屏幕尺寸
      viewBox,     // 画布的视口
    },
    coords: {
      toDiagramSpace,  // 坐标转换函数：屏幕空间 -> 图形空间
      toScreenSpace,   // 坐标转换函数：图形空间 -> 屏幕空间
    },
    pointer: {
      spaces: {
        screen: pointerScreenCoords,  // 指针在屏幕空间中的坐标
        diagram: pointerDiagramCoords,  // 指针在图形空间中的坐标
      },
      style: pointerStyle,  // 指针样式
      setStyle: setPointerStyle,  // 更新指针样式的方法
    },
  };

  // 提供 CanvasContext 上下文值，并渲染子组件
  return (
    <CanvasContext.Provider value={contextValue}>
      <div {...attrs} ref={canvasWrapRef}>
        {children}  {/* 渲染子组件 */}
      </div>
    </CanvasContext.Provider>
  );
}

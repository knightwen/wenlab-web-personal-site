export const midasModels = [
  [
    "/models/nujiang-bridge-completed.glb",
    "怒江大桥 · 成桥阶段",
    "Nujiang Bridge · Completed",
    "沿桥面观察主拱圈、拱上立柱与桥面系的空间关系，留意拱顶附近立柱高度的变化。",
    "Follow the deck across the arch and compare the heights of the columns as they approach the crown.",
  ],
  [
    "/models/nujiang-bridge-max-cantilever.glb",
    "怒江大桥 · 最大悬臂阶段",
    "Nujiang Bridge · Maximum Cantilever Stage",
    "拱圈尚未合龙。转到侧面，可以看到扣索如何从索塔连接到悬伸的拱肋。",
    "Before the arch closes, the two halves cantilever out from the banks. A side view shows how the temporary stays connect the towers to the arch ribs.",
  ],
] as const;
export const spaceGassModels = [
  [
    "/models/steel-frame-and-hopper.glb",
    "钢框架与料斗组合结构",
    "Steel Frame and Hopper",
    "观察料斗壁板和加劲肋的布置，以及料斗与下部支承框架的连接位置。",
    "Inspect the hopper plates and stiffeners, then follow the lower edge to its supports on the steel frame.",
  ],
  [
    "/models/steel-frame-structure.glb",
    "钢框架结构",
    "Steel Frame Structure",
    "从平面和侧面比较各层梁柱的布置，查看不同跨内的支撑体系。",
    "Compare the framing at each level in plan and elevation, and locate the braced bays.",
  ],
  [
    "/models/transfer-chute.glb",
    "转运溜槽",
    "Transfer Chute",
    "从入口沿溜槽向下观察截面的变化，放大转折处查看板件划分和加劲构造。",
    "Trace the changing cross-section from the inlet and zoom in on the plates and stiffeners around the bend.",
  ],
] as const;
export const intros = {
  "finite-elements": [
    "在桥梁与工业钢结构分析中，我独立完成有限元建模和加载。建立模型时，我会判断哪些细节可以简化，如何表示连接与支承，以及各施工阶段应施加哪些荷载。进入后处理阶段后，我与高级工程师讨论结构响应和分析结果。",
    "I build and load finite element models for bridges and industrial steelwork. I decide which details to simplify, how to represent connections and supports, and which loads apply at each construction stage. During post-processing, I discuss the structural response with senior engineers.",
  ],
  "structural-dynamics": [
    "从多自由度系统的运动方程出发，用 MATLAB 和 Python 计算结构在外部激励下的位移与速度。",
    "I use MATLAB and Python to solve the equations of motion for systems with multiple degrees of freedom and track their displacement and velocity.",
  ],
  computation: [
    "我把结构设计中反复使用的计算方法整理到 Wen Lab，让工程师可以从设计条件一路核对到计算结果。",
    "I built Wen Lab to bring recurring engineering calculations together and help engineers trace a result back to its inputs.",
  ],
  ai: [
    "我在开发工程工具的过程中尝试用 AI 辅助编程，也在探索如何让工程资料更容易检索和核对。",
    "I use AI to assist with software development and am exploring how it can help engineers retrieve and check project information.",
  ],
};

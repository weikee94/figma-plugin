// 创建最小单位按钮组件
async function createMinimalButton(x: number, y: number, label: string): Promise<FrameNode> {
  // 创建按钮容器
  const button = figma.createFrame();
  button.name = `Button - ${label}`;
  button.x = x;
  button.y = y;
  button.layoutMode = 'HORIZONTAL';
  button.primaryAxisAlignItems = 'CENTER';
  button.counterAxisAlignItems = 'CENTER';
  button.paddingLeft = 12;
  button.paddingRight = 12;
  button.paddingTop = 8;
  button.paddingBottom = 8;

  // 设置背景颜色
  button.fills = [{ type: 'SOLID', color: { r: 0.2, g: 0.6, b: 1 } }];
  button.cornerRadius = 4;

  // 创建文本
  const text = figma.createText();
  text.characters = label;
  text.fontSize = 14;
  text.fontName = { family: 'Roboto', style: 'Regular' };
  text.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];

  // 加载字体
  await figma.loadFontAsync(text.fontName);

  // 将文本添加到按钮中
  button.appendChild(text);

  return button;
}

// 创建测试按钮
(async () => {
  const button = await createMinimalButton(0, 0, 'Click me');
  figma.currentPage.appendChild(button);
  figma.currentPage.selection = [button];
  figma.viewport.scrollAndZoomIntoView([button]);

  figma.closePlugin();
})();

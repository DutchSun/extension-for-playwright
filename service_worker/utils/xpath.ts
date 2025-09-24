/**
 * 生成元素的 XPath，优先使用特征属性
 * @param {HTMLElement} element - 目标元素
 * @returns {string} 生成的 XPath
 */
function generateXPath(element: HTMLElement): string {
  // 处理根元素
  if (element === document.documentElement) {
    return "/html";
  }
  const tagName = element.tagName.toLowerCase();

  // 1. 优先使用 ID（最稳定）
  if (element.id) {
    return `//${tagName}[@id=${escapeXPathString(element.id)}]`;
  }

  // 2. 其次使用 name 属性
  const attrName = element.getAttribute("name");
  if (attrName) {
    return `//${tagName}[@name=${escapeXPathString(attrName)}]`;
  }

  // 3. 然后使用 class 属性（处理多类名）
  if (element.className && typeof element.className === "string") {
    const classes = element.className.trim().split(/\s+/);
    if (classes.length > 0) {
      // 使用所有类名组合（更精确）
      const classConditions = classes
        .map(
          (cls) =>
            `contains(concat(" ", normalize-space(@class), " "), " ${escapeXPathString(
              cls
            )} ")`
        )
        .join(" and ");

      return `//${tagName}[${classConditions}]`;
    }
  }

  // 4. 使用其他唯一属性（如 data-* 属性）
  const uniqueAttributes = ["data-id", "data-testid", "data-cy", "data-qa"];
  for (const attr of uniqueAttributes) {
    if (element.hasAttribute(attr)) {
      const value = element.getAttribute(attr) || "";
      return `//${tagName}[@${attr}=${escapeXPathString(value)}]`;
    }
  }

  // 5. 最后使用层级结构（递归处理父元素）
  const parent = element.parentNode as HTMLElement;
  if (!parent) return "";

  // 获取父元素的 XPath
  const parentXPath = generateXPath(parent);

  const index = getElementIndex(element);

  // 构建完整路径
  return `${parentXPath}/${tagName}${index > 1 ? `[${index}]` : ""}`;
}

/**
 * 转义 XPath 字符串中的特殊字符
 * @param {string} str - 需要转义的字符串
 * @returns {string} 转义后的字符串
 */
function escapeXPathString(str: string): string {
  if (str.includes('"') && str.includes("'")) {
    // 处理同时包含单引号和双引号的情况
    const parts = str.split('"');
    return `concat("${parts.join('", \'"\', "')}")`;
  } else if (str.includes('"')) {
    // 包含双引号，使用单引号包裹
    return `'${str}'`;
  } else {
    // 默认使用双引号包裹
    return `"${str}"`;
  }
}

/**
 * 获取元素在父元素中的位置索引
 * @param {HTMLElement} element - 目标元素
 * @returns {number} 索引位置（从1开始）
 */
function getElementIndex(element: HTMLElement): number {
  const parent = element.parentNode;
  if (!parent) return 1;

  const tagName = element.tagName.toLowerCase();
  const siblings = parent.children;
  let index = 0;

  for (let i = 0; i < siblings.length; i++) {
    if (siblings[i].tagName.toLowerCase() === tagName) {
      index++;
      if (siblings[i] === element) {
        return index;
      }
    }
  }

  return index;
}

export function parseXPathByPoint(x: number, y: number) {
  const element = document.elementFromPoint(x, y) as HTMLElement;
  if (element) {
    return generateXPath(element);
  }
  return "";
}

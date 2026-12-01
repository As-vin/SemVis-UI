export function convertHtmlToJsx(htmlCode: string): string {
  // 基础转换：将 HTML 转为 JSX 格式
  let jsx = htmlCode
    .replace(/class=/g, "className=")
    .replace(/for=/g, "htmlFor=")
    .replace(/onclick=/g, "onClick=")
    .replace(/onchange=/g, "onChange=")
    .replace(/onsubmit=/g, "onSubmit=")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<input([^>]*)>/g, "<input$1 />")
    .replace(/<br>/g, "<br />")
    .replace(/<hr>/g, "<hr />")
    .replace(/<img([^>]*)>/g, "<img$1 />");

  const componentName = "GeneratedComponent";
  return `import React from "react";\n\ninterface ${componentName}Props {\n  className?: string;\n}\n\nexport default function ${componentName}({ className }: ${componentName}Props) {\n  return (\n    <div className={className}>\n${jsx.split("\n").map((l) => "      " + l).join("\n")}\n    </div>\n  );\n}`;
}

export function convertHtmlToVue(htmlCode: string): string {
  const template = htmlCode
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();

  return `<template>\n  <div>\n${template.split("\n").map((l) => "    " + l).join("\n")}\n  </div>\n</template>\n\n<script setup lang="ts">\n// Add your logic here\n</script>\n\n<style scoped>\n/* Add your styles here */\n</style>`;
}

export function extractDesignTokens(htmlCode: string): string {
  // 尝试提取 CSS Variables
  const tokenMatches = htmlCode.match(/--[\w-]+\s*:\s*[^;]+;/g) || [];
  const uniqueTokens = [...new Set(tokenMatches)];

  if (uniqueTokens.length === 0) {
    return `/* 未在代码中检测到 CSS Variables */\n/* 建议手动提取颜色、字体、间距等设计 Token */\n`;
  }

  return `:root {\n  /* Design Tokens extracted from generated code */\n${uniqueTokens.map((t) => `  ${t}`).join("\n")}\n}`;
}

export function convertToCssModules(htmlCode: string): string {
  // 提取内联 style 和 <style> 标签内容
  const styleMatch = htmlCode.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  const css = styleMatch ? styleMatch[1].trim() : "/* No inline styles found */";

  // 移除 HTML 中的 style 标签
  const htmlWithoutStyle = htmlCode.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "").trim();

  return `/* CSS Modules */\n${css}\n\n/* HTML Structure */\n/* ${htmlWithoutStyle.split("\n").join("\n * ")} */`;
}

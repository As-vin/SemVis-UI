import re

path = 'f:/Java_Project/vin_mainCode/SemVis-UI/desktop/src/styles.css'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = '''/* ==========================================
   空间UI 特殊覆盖 — 磨砂玻璃卡片
   ========================================== */
html[data-personality="spatial-ui"] .bg-bg-card,
html[data-personality="spatial-ui"] [class*="bg-bg-card"] {
  background: rgba(255, 255, 255, 0.10) !important;
  backdrop-filter: blur(20px) saturate(180%) !important;
  -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
}
html[data-personality="spatial-ui"] .bg-bg-card:hover,
html[data-personality="spatial-ui"] [class*="bg-bg-card"]:hover {
  background: rgba(255, 255, 255, 0.14) !important;
  border-color: rgba(56, 189, 248, 0.35) !important;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
}

/* ==========================================
   蒸汽波 特殊覆盖 — 复古深紫层次
   ========================================== */
html[data-personality="vaporwave"] .bg-bg-card,
html[data-personality="vaporwave"] [class*="bg-bg-card"] {
  background: #141428 !important;
  border: 1px solid #1E1E3A !important;
  box-shadow: 0 4px 14px rgba(10, 10, 20, 0.45) !important;
}
html[data-personality="vaporwave"] .bg-bg-card:hover,
html[data-personality="vaporwave"] [class*="bg-bg-card"]:hover {
  background: #1A1A32 !important;
  border-color: rgba(91, 74, 138, 0.50) !important;
  box-shadow: 0 8px 24px rgba(91, 74, 138, 0.15) !important;
}'''

new = '''/* ==========================================
   深空星蓝 特殊覆盖 — 磨砂玻璃卡片
   ========================================== */
html[data-personality="deep-space-blue"] .bg-bg-card,
html[data-personality="deep-space-blue"] [class*="bg-bg-card"] {
  background: rgba(30, 48, 79, 0.85) !important;
  backdrop-filter: blur(16px) saturate(140%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(140%) !important;
  border: 1px solid rgba(137, 159, 194, 0.15) !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.30) !important;
}
html[data-personality="deep-space-blue"] .bg-bg-card:hover,
html[data-personality="deep-space-blue"] [class*="bg-bg-card"]:hover {
  background: rgba(30, 48, 79, 0.95) !important;
  border-color: rgba(67, 160, 245, 0.35) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35) !important;
}

/* ==========================================
   暮紫星云 特殊覆盖 — 柔紫哑光层次
   ========================================== */
html[data-personality="twilight-purple"] .bg-bg-card,
html[data-personality="twilight-purple"] [class*="bg-bg-card"] {
  background: #332D4E !important;
  border: 1px solid #3D365C !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.30) !important;
}
html[data-personality="twilight-purple"] .bg-bg-card:hover,
html[data-personality="twilight-purple"] [class*="bg-bg-card"]:hover {
  background: #3A3356 !important;
  border-color: rgba(178, 120, 224, 0.40) !important;
  box-shadow: 0 8px 24px rgba(178, 120, 224, 0.12) !important;
}'''

if old in content:
    content = content.replace(old, new)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('success')
else:
    print('not found')

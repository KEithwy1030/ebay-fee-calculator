# DESIGN.md — eBay Fee Calculator（2026-12-18 改版）

气质：「二手货架标签墙」。冷灰白底、钴蓝账行、价签黄选中态；类别是带孔的货架价签，点选切换。
防撞：与 tiktok 浅灰紫取景框、whatnot 黑紫竞拍、EPR 地图、NameCheck 奶油纸红印章全不同。
注：shopify/poshmark/mercari 内页仍用旧 assets/style.css（收据风），首页已独立内联样式，互不影响。

## Token
- --bg:#f4f6f8 --ink:#14202e --cobalt:#0047c7 --tag:#ffd21f --muted:#5b6b7a
- 字体：Libre Franklin 全站，数字 tabular
- 骨架：全宽 1180px 横向账行（结果行→类别标签墙→输入行→拆分行→点图行）；手机吸底结果条
- 视觉图（随输入动）：类别费率点图（7 类别一轴，选中黄点，可点切换）+ 费用拆分条（到手/成本/FVF/per-order）
- 交互：类别价签点选，结果可分享（URL 参数 cat/price/ship/cost）
- 文案 641 词；护标题/canonical(xi)/GA4 G-LRL41Z45DM/结构化（WebApplication+FAQPage）/费率表与 cap 逻辑

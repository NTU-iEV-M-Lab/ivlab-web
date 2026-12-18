---
# ===== 必填 =====
# 活動標題。中文寫在 index.zh.md，英文另建 index.en.md（欄位相同，內容翻譯）。
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
# 開始日（YYYY-MM-DD）。結束日過後，活動會自動從「近期活動」移到依年份排列的過去活動。
date: {{ now.Format "2006-01-02" }}
# 一兩句摘要，顯示在活動列表與活動頁開頭。
summary: ""

# ===== 選填 =====
# 搜尋引擎與社群分享用的說明（未填時使用網站預設）。
description: ""
# 結束日（多日活動才需要）。
# endDate: 2026-12-14
# 活動類型，例如：國際學術研討會、國際學術交流、專題演講。
eventType: ""
# 地點。
location: ""
# 英文或原文標題，顯示在活動頁標題下方。
# originalTitle: ""
# 列表縮圖。未填時依序使用 poster、photos 的第一張。圖片放在 static/events/，這裡寫 /events/檔名.jpg
# cover: "/events/example-cover.jpg"
# 海報（與照片一起顯示在活動頁的圖片區，排在照片之後；直式圖片會限制高度）。
# poster: "/events/example-poster.jpg"
# posterAlt: "海報的文字說明"
# 活動照片。第一張為主圖，其餘排成格狀（共兩張時並排），點擊開啟原圖。放在 static/events/<活動資料夾>/
# photos:
#   - src: "/events/example/group.jpg"
#     alt: "照片內容的文字說明"
#     caption: "照片說明（顯示在照片下方）"
# 主題標籤。
topics: []
# 本實驗室受邀演講（活動頁內文之後的重點框）。
# keynote:
#   label: "本實驗室受邀講者"
#   time: "2026 年 12 月 4 日 · 10:00–11:00"
#   speaker: "李綱教授"
#   speakerEn: "Prof. Kang Li"
#   affiliation: ""
#   talk: ""
# 報名截止日（只在活動尚未結束時顯示）。
# registrationDeadline: 2026-11-19
# 連結按鈕。kind：register（報名，活動結束後自動隱藏）、document（文件）、external（外部網站）。
links: []
#   - label: "立即報名"
#     url: "https://..."
#     kind: "register"
# 若這個活動也出現在無人載具研發設計中心網站，填中心活動的 slug：
# 不會再由中心清單產生另一個活動頁，本頁會加上「完整活動紀錄」連結。
# uvrdc: "international-physical-ai-robotics-symposium-2026"
---
活動內文（Markdown）。

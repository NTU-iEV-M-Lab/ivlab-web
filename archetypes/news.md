---
# 活動標題（英文版請另建 index.en.md）
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
description: ""
# 開始日與結束日（單日活動可不填 endDate）。結束日過後，活動會自動移到「過去活動」。
date: {{ now.Format "2006-01-02" }}
endDate:
eventType: ""
location: ""
registrationDeadline:
# 海報放在 static/events/，這裡寫 /events/檔名.jpg
poster: ""
posterAlt: ""
summary: ""
topics: []
# keynote:
#   label: "本實驗室受邀講者"
#   time: ""
#   speaker: ""
#   affiliation: ""
#   talk: ""
# kind: register（活動結束後自動隱藏）、document、external
links: []
---

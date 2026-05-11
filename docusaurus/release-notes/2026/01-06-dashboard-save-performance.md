---
slug: 2026-01-dashboard-save-performance
date: 2026-01-06
title: "⚡ Saving Canvas Dashboard edits is now much faster, especially after heavy editing"
description: "Saving Canvas Dashboard edits is now significantly faster (often 2x), especially after heavy editing sessions."
sidebar_label: "⚡ Saving Canvas Dashboard edits is now much faster"
tags: [enhancement]
---

We've shipped a **performance improvement** that makes **saving edits on Canvas Dashboards** significantly **faster** (often 2x faster), especially when you’ve made lots of changes in one editing session.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/CRwbeBru3Zg?si=Q_4meiuIJ2hWVMPj&autoplay=1&mute=1&loop=1&playlist=CRwbeBru3Zg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>

## ⚙️  What we changed (how we got the speedup)

### :turtle: Before (slower path)

- We **tracked individual user actions** during an edit session.
- Then we **generated update code for each action** (delete, resize, move, edit, etc.). 
- With lots of interactions, that meant lots of processing → **time-consuming at Save**.

### :zap: After (faster path)

- Instead of caring about every single action, we now **compare the dashboard version "before edit session" and "when user clicks save"**
- We then **generate the update code once**, based on the final difference.
- Result: **much less work during Save**, and a noticeably faster saving experience, especially for “heavy edit” sessions.
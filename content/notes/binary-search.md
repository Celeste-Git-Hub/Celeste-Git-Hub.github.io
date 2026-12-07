---
title: "二分答案：把最优化变成判定"
date: 2026-12-07
tags: ["二分", "模板"]
categories: ["知识点"]
toc: true
mathjax: true
---

## 什么时候用

题面里出现这几种说法，基本就是二分答案：

- 「最大化最小值」/「最小化最大值」
- 「最小的 $k$，使得……成立」
- 「最多能……多少」

它们的共同点是：**答案有单调性**——如果 $x$ 可行，那么所有比 $x$ 更宽松的答案也可行。有单调性，就能二分。

## 模板

```cpp
// 找最小的满足 check(x) 为真的 x，答案在 [lo, hi] 内
long long lo = L, hi = R, ans = -1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;   // 防溢出
    if (check(mid)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`check` 写错是这类题最常见的死法，写完先用小数据手算几组。

## 三个坑

**一、边界开闭。** 上面这套是闭区间写法，`lo = mid + 1` 和 `hi = mid - 1` 必须成对出现，混着写必死循环。

**二、`mid` 溢出。** `(lo + hi) / 2` 在 `lo + hi` 超过 `int` 范围时会回绕，所以写成 `lo + (hi - lo) / 2`。

**三、`check` 的复杂度。** 二分是 $O(\log V)$，如果 `check` 是 $O(n)$，总复杂度 $O(n \log V)$；`check` 里再套一层 `sort`，就会变成 $O(n \log n \log V)$，很多时候会 T。

## 一道例题

> 有 $n$ 根绳子，长度 $a_i$，要剪出 $k$ 段等长的绳子，问每段最长多少。

答案满足单调性：每段越短，能剪出的段数越多。所以直接二分长度，`check(len)` 统计 $\sum \lfloor a_i / len \rfloor \ge k$。

注意浮点二分要限制次数（比如 100 次），别用 `eps` 判断，容易死循环。

---
title: "模板题解：最长严格上升子序列（输出方案）"
date: 2026-12-07
tags: ["LIS", "DP", "二分"]
categories: ["题解"]
toc: true
mathjax: true
---

## 题意

给定长度为 $n$ 的序列 $a$，求最长严格上升子序列的长度，并输出**任意一组**方案（下标）。

$n \le 10^5$。

## 思路

朴素做法是 $O(n^2)$ 的 DP：

$$
dp_i = 1 + \max_{j < i,\ a_j < a_i} dp_j
$$

$10^5$ 会超时，所以要换成「维护每个长度的最小结尾」的做法。

设 `tails[k]` 表示**长度为 $k+1$ 的严格上升子序列里，最小的结尾值**。这个数组是单调不降的，可以二分。

对每个 $a_i$：

1. 在 `tails` 里找第一个 $\ge a_i$ 的位置 $p$（严格上升用 `lower_bound`）
2. 如果找不到，说明可以接在最长的后面，`tails.push_back(a_i)`
3. 否则用 $a_i$ 替换 `tails[p]`，同时记下 $i$ 是从哪个位置转移来的

## 关键：严格 vs 不降

这是这道题最容易错的地方：

- **严格上升**：`lower_bound`，替换第一个 $\ge a_i$ 的位置
- **最长不降**：`upper_bound`，替换第一个 $> a_i$ 的位置

写反了，在 `2 2 2 2 2` 这种数据上会输出 $5$，正确答案是 $1$。

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);

    vector<long long> tails;
    vector<int> tailIdx, pre(n + 1, 0);

    for (int i = 1; i <= n; i++) {
        int p = lower_bound(tails.begin(), tails.end(), a[i]) - tails.begin();
        if (p > 0) pre[i] = tailIdx[p - 1];
        if (p == (int)tails.size()) {
            tails.push_back(a[i]);
            tailIdx.push_back(i);
        } else {
            tails[p] = a[i];
            tailIdx[p] = i;
        }
    }

    int k = tails.size();
    vector<int> ans;
    for (int cur = tailIdx[k - 1]; cur; cur = pre[cur]) ans.push_back(cur);
    reverse(ans.begin(), ans.end());

    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d ", ans[i]);
}
```

## 复杂度

时间 $O(n \log n)$，空间 $O(n)$。

## 复盘

- 方案还原靠 `pre` 数组，**记录时机**是在确定 $p$ 之后、替换之前
- 多个最优解都合法，所以判题必须用 SPJ
- 想练手的话，可以自己加一问：输出**字典序最小**的方案

---
title: 糖果传递
date: 2026-12-15
tags:
  - 货仓选址
  - 推式子
categories:
  - 题解
toc: true
mathjax: true
---
[原题链接](https://loj.ac/p/10010)

令$x_i$为$i \to i + 1$的净流量，可正可负。题目要求最小化$\sum\limits_{i=1}^n|x_i|$。令$b_i=a_i-avg$，其中$avg$为数组$a$元素平均值。对于$a_i$而言，目标是变为$avg$，所以$a_i-x_i+x_{i-1}=avg$，那么$x_i-x_{i-1}=a_i-avg=b_i$。令$p_i=\sum\limits_{k=1}^ib_i=x_i-x_0$，那么$\sum\limits_{i=1}^n|x_i|=\sum\limits_{i=1}^n|p_i-(-x_0)|$，货仓选址结论取中位数即可。

```cpp
void solve() {
    int n; cin >> n;
    vector<LL> a(n + 1);
    LL sum = 0;
    for (int i = 1; i <= n; ++ i) {
        cin >> a[i];
        sum += a[i];
    }
    LL avg = sum / n;
    vector<LL> p(n + 1);
    for (int i = 1; i <= n; ++ i) {
        p[i] = p[i - 1] + a[i] - avg;
    }
    sort(p.begin() + 1, p.end());
    LL mid = p[(n + 1) / 2];
    LL res = 0;
    for (int i = 1; i <= n; ++ i) res += abs(p[i] - mid);
    cout << res << ent;
}
```


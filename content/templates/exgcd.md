---
title: 扩展欧几里得
date: 2026-12-21
tags:
  - 数论
  - exgcd
  - 模板
categories:
  - 模板库
toc: true
mathjax: true
---
## 扩展欧几里得

对于不定方程$ax+by=c$，由裴蜀定理可知当且仅当$\gcd(a,b) \mid c$有解。令$g = \gcd(a, b)$，如果$ax+by = g$的解是${x_0,y_0}$，那么$ax+by=c$的解是$(\frac{cx_0}{g}, \frac{cy_0}{g})$。



### $ax+by=g$怎么解

首先根据辗转相除法，有
$$
\begin{cases}
g = ax + by \\
g = a^\prime x^\prime + b^\prime y^\prime \\
a^\prime = b \\
b^\prime = a \% b = a  - \lfloor\frac{a}{b}\rfloor b
\end{cases}
$$
那么
$$
g = a^\prime x^\prime + b^\prime y^\prime \\ = b x^\prime + (a - \lfloor\frac{a}{b}\rfloor b) y^\prime \\ = a y^\prime + b(x^\prime - \lfloor\frac{a}{b}\rfloor y^\prime)
$$
所以
$$
\begin{cases}
x = y^\prime \\
y = x^\prime - \lfloor\frac{a}{b}\rfloor y^\prime
\end{cases}
$$

```cpp
LL exgcd(LL a, LL b, LL& x, LL& y) {
    if (b == 0) {
        x = 1;
        y = 0;
        return a;
    }
    LL x_1, y_1;
    LL g = exgcd(b, a % b, x_1, y_1);
    x = y_1;
    y = x_1 - (a / b) * y_1;
    return g;
}
```


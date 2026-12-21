---
title: DST (disjoint sparse table)
date: 2026-12-20
tags:
  - 模板
  - DST
categories:
  - 知识点
  - 模板库
toc: true
mathjax: true
---
## DST (disjoint sparse table)

普通的$st$表需要满足幂等性，也就是对一个元素重复操作对结果无影响，比如最值或者$\gcd$之类的。但是对于区间和和区间积这种就需要使用不重叠$st$表，也就是$DST$。

### 建表

**$st$表需要$\text{0-based}$**。对于每个层级$k=0,1,\cdots$，把数组按照$2^{k+1}$分块，那么这个块的一半是$2^k$，块大小是$2^{k+1}$，设某一块的起点是$start$，那么这一块就是$[start, start + 2^{k+1})$。

我们约定
$$
\begin{cases}
half = 2^k \\
block = 2^{k+1} \\ 
mid = start + half \\ 
end = \min(start + block, n) \\
left = \min(mid, n)
\end{cases}
$$
对每一个块：

* 左半边从$left-1$开始，$st[k][i]$表示这块从$i$开始到切点的后缀。
* 右半边从$mid$开始，$st[k][i]$表示这块从切点开始到$i$的前缀。

### 查询

类似完全二叉树的编号，对于查询$(l, r)$，他们的$LCA$所在层数就是$(l,r)$第一个二进制位不一样的位置。所以使用$\_\_builtin\_clz$函数。不过由于叶子节点是第$0$层，所以使用$31 - \_\_builtin\_clz(l \oplus r)$。**对于$l=r$要特判**。

### 例题一

[原题链接](https://codeforces.com/group/1rv4rhCsHp/contest/102954/problem/A)

查询一个区间内的最大值个数。$(1 \leq n \leq 10^6, 1 \leq a_i \leq 10^9, 1 \leq q \leq 3 \cdot 10^7)$，强制在线。

```cpp
const int N = 1e6 + 5;
int a[N];
struct DST {
    int st[20][N], cnt[20][N];
    int n;

    void init(int _n) {n = _n;}

    void build(const int a[]) {
        for (int k = 0; (1 << k) < n; ++ k) {
            int half = 1 << k;
            int block = half << 1;
            for (int start = 0; start < n; start += block) {
                int mid = start + half;
                int end = min(start + block, n);
                int left = min(mid, n);
                st[k][left - 1] = a[left];
                cnt[k][left - 1] = 1;
                for (int i = left - 2; i >= start; -- i) {
                    st[k][i] = max(st[k][i + 1], a[i + 1]);
                    cnt[k][i] = cnt[k][i + 1];
                    if (a[i + 1] == st[k][i + 1]) cnt[k][i] ++; 
                    else if (a[i + 1] > st[k][i + 1]) cnt[k][i] = 1;
                }
                if (mid < end) {
                    st[k][mid] = a[mid + 1];
                    cnt[k][mid] = 1;
                    for (int i = mid + 1; i < end; ++ i) {
                        st[k][i] = max(st[k][i - 1], a[i + 1]);
                        cnt[k][i] = cnt[k][i - 1];
                        if (a[i + 1] == st[k][i - 1]) cnt[k][i] ++; 
                        else if (a[i + 1] > st[k][i - 1]) cnt[k][i] = 1;
                    }
                }
            }
        }
    }

    int query(int l, int r) {
        if (l == r) return 1;
        -- l; -- r;
        int k = 31 - __builtin_clz(l ^ r);
        int res = 0;
        if (st[k][l] == st[k][r]) res = cnt[k][l] + cnt[k][r];
        else if (st[k][l] > st[k][r]) res = cnt[k][l];
        else res = cnt[k][r];
        return res;
    }
} dst;

void solve() {
    int n; cin >> n;
    for (int i = 1; i <= n; ++ i) cin >> a[i];
    dst.init(n); dst.build(a);
    int q, x, y, z, t; cin >> q >> x >> y >> z >> t;
    int res = 1, last = 0;
    for (int i = 1; i <= q; ++ i) {
        int l = ((LL)last * x + y) % n + 1;
        int r = ((LL)last * z + t) % n + 1;
        if (l > r) swap(l, r);
        last = dst.query(l, r);
        res = ((LL)res * last) % mod;
    }
    cout << res << ent;
}
```

### 例题二

[原题链接](https://codeforces.com/group/1rv4rhCsHp/contest/102954/problem/B)

查询区间乘积对$mod$取模（无法求逆元）。$(1 \leq n \leq 10^6, 0 \leq a_i \leq 10^9, 1 \leq q \leq 10^6)$。

```cpp
const int N = 1e6 + 5;
int a[N];
struct DST {
    int st[20][N];
    int n;

    void init(int _n) {n = _n;}

    void build(const int a[]) {
        for (int k = 0; (1 << k) < n; ++ k) {
            int half = 1 << k;
            int block = half << 1;
            for (int start = 0; start < n; start += block) {
                int mid = start + half;
                int end = min(start + block, n);
                int left = min(mid, n);
                st[k][left - 1] = a[left];
                for (int i = left - 2; i >= start; -- i) {
                    st[k][i] = (LL)st[k][i + 1] * a[i + 1] % mod;
                }
                if (mid < end) {
                    st[k][mid] = a[mid + 1];
                    for (int i = mid + 1; i < end; ++ i) {
                        st[k][i] = (LL)st[k][i - 1] * a[i + 1] % mod;
                    }
                }
            }
        }
    }

    int query(int l, int r) {
        if (l == r) return a[l] % mod;
        -- l; -- r;
        int k = 31 - __builtin_clz(l ^ r);
        return (LL)st[k][l] * st[k][r] % mod;
    }
} dst;

void solve() {
    int n; cin >> n;
    for (int i = 1; i <= n; ++ i) cin >> a[i];
    dst.init(n); dst.build(a);
    int q; cin >> q;
    while (q -- ) {
        int l, r; cin >> l >> r;
        cout << dst.query(l, r) << ent;
    }
}
```


---
title: abc489e题解
date: 2026-12-21
tags:
  - 树状数组
categories:
  - 题解
toc: true
mathjax: true
---
## abc489e题解

[原题链接](https://atcoder.jp/contests/abc489/tasks/abc489_e)

题目大意是挑选两个区间$P_1,P_2$，其并集能覆盖区间$P_1 \cup P_2 = [0,m-1]$。那么等价于$\overline{P_1} \cap \overline{P_2} = \emptyset$。

设$\overline{P_i}$的起点为$t_i$，长度为$g_i$，那么这个区间为$[t_i,t_i+g_i)$。不妨设在$i<j, t_i<t_j$条件下要满足以下条件：
$$
\begin{cases}
t_i + g_i \leq t_j \\
t_j + g_j \leq t_i + m \iff t_j + g_j - m \leq t_i
\end{cases}
$$
那么我先按照$t$升序排列，然后枚举当前下标$j$时，找出满足$t_i + g_i \leq t_j$的下标$i$，这样第一个不等式满足之后，用值域树状数组维护第二个不等式即可。由于$t$升序，第一个不等式中如果一个$i$满足之后，后面会一直满足，所以可以事先将$\{t_i+g_i,i\}$插入小根堆，每次查询堆顶是否满足$t_i+g_i \leq t_j$。

```cpp
struct BIT { 
    vector<LL> s;
    int n, L;

    BIT(int _n) {
        n = _n;
        s.resize(n + 1);
        L = 0;
        while (1 << (L + 1) <= n) ++ L;
    }

    void update(int idx, LL val) {
        while (idx <= n) {
            s[idx] += val;
            idx += lowbit(idx);
        }
    }

    LL query(int idx) {
        LL res = 0;
        while (idx) {
            res += s[idx];
            idx -= lowbit(idx);
        }
        return res;
    }
};

struct Info {
    int t, g;
    
    bool operator<(const Info& other) const {
        return t < other.t;
    }
};

void solve() {
    int n, m; cin >> n >> m;
    vector<Info> a(n + 1);
    for (int i = 1; i <= n; ++ i) {
        int s, l; cin >> s >> l;
        a[i] = {(s - 1 + l) % m + 1, m - l};
    }
    sort(a.begin() + 1, a.end());
    priority_queue<PII, vector<PII>, greater<>> pq;
    LL res = 0;
    BIT bit(m + 10);
    for (int i = 1; i <= n; ++ i) {
        if (i > 1) {
            while (!pq.empty() && pq.top().first <= a[i].t) {
                int pos = pq.top().second;
                bit.update(a[pos].t, 1);
                pq.pop();
            }
            res += bit.query(m + 2) - bit.query(max(0, a[i].t + a[i].g - m - 1));
        }
        pq.emplace(a[i].t + a[i].g, i);
    }
    cout << res << ent;
}
```


---
title: AC 自动机
date: 2026-12-09
tags:
  - AC自动机
  - 字符串
  - 模板
categories:
  - 模板库
toc: false
mathjax: false
---
```cpp
const int N = 1e6 + 5;
int tr[N][26], ne[N], idx;
vector<int> orders; // 倒序就可以在fail树上dp

void insert(const string& s) { // 本质trie
    int p = 0;
    for (int i = 0; i < (int)s.size(); ++ i) {
        int j = s[i] - 'a';
        if (!tr[p][j]) tr[p][j] = ++ idx;
        p = tr[p][j];
    }
}

void build() { // BFS求ne
    queue<int> q;
    for (int i = 0; i < 26; ++ i) {
        if (tr[0][i]) {
            q.emplace(tr[0][i]);
            orders.emplace_back(tr[0][i]);
        }
    }
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int i = 0; i < 26; ++ i) {
            int p = tr[u][i];
            if (!p) { // 如果不存在，我们假定存在一个儿子，这个儿子是tr[ne[u]][i]
                tr[u][i] = tr[ne[u]][i];
            } else { // 否则ne[p]是tr[ne[u]][i]
                ne[p] = tr[ne[u]][i];
                q.emplace(p);
                orders.emplace_back(p);
            }
        }
    }
}

void clear() { // 多测清空
    for (int v = 0; v <= idx; ++ idx) {
        memset(tr[v], 0, sizeof tr[v]);
        ne[v] = 0;
    }
    idx = 0;
    orders.clear();
}
```


# 梯级水量推演的索引域编译与波前续算

fixtures/program.txt 保存示例源稿。fixtures/records.json 保存与之对应的合成目标能力和交换记录。

## 交换约定

负索引读取只能从登记边界取。域点按时间和站点的组合关系决策。halo 是条带交接允许的边缘槽数；cells 是目标驻留，结果完成后可移交到宿主，回执依赖对应的边界版本。源稿示例的负 t 可跨过 -1，诊断需能具体指出。

## 读取资料

fixtures/wire.json 含两次 TCP 连接的分片，十六进制内容拼接后为 UTF-8 的换行分隔 JSON。测试只用回环地址重新传送字节。channel 标明记录种类，session 是来源局部键，record 为原记录。分片边界没有消息含义。

使用 Node.js 24.22.2 和标准库。运行 node --test 核对输入及回环通信，运行 node input.mjs 查看输入摘要。读取入口也接受同结构资料目录。manifest.json 保存源稿和记录原件的 SHA-256。

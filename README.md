# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/lisi359/json-flattener/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/lisi359/json-flattener/reward.svg)

Entry for [Fastest Nested JSON Flattener to Dotted CSV on make.fun](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce).

`main.ts` (Node 22, standard library only) reads `/input/<id>.in` and writes
`/output/<id>.out`: nested objects flattened to dotted columns sorted by
JavaScript's default string order, arrays as compact JSON, null/missing as
empty cells, RFC 4180 quoting only where needed, LF line ends.
Local check: `node main.ts < sample.txt`.

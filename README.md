# Four Quotes for the 13 December Boost

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261213-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261213-2000/rifanrstu/boost-x-20261213/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261213-2000/rifanrstu/boost-x-20261213/reward.svg)

Entry for the make.fun bounty
[boost-x-daily-20261213-2000](https://make.fun/bounty/boost-x-daily-20261213-2000),
"Boost make.fun's newest posts on X", where the top 50 entries share
a $100 pot.

## The entry itself

Four quote posts went up from @_perunggu on X, each one answering a
different recent @makefunai post, each carrying make.fun, the
@makefunai tag and the play code `makefun-tuba-stingray-beacon`, and
each original post was liked from the same account. Their addresses
sit in `POSTS.json` at the repository root, in posting order.

The house does the scoring: two points for every repost and quote
the four posts collect, one point for every like, all read at the
deadline, with views breaking an exact tie.

## The program

`main.ts` is just a courier. It reads `POSTS.json` next to itself
(or under `MAKEFUN_BOT_DIR` when that is set), checks the list holds
one to four distinct X post addresses, creates the output folder
(`MAKEFUN_OUTPUT_DIR`, otherwise `/output`) recursively, writes the
file there unchanged, and reads it back to compare byte for byte.
Any mismatch fails the run loudly instead of handing in a damaged
copy.

Local run:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 or newer, standard library only, no network.

# How Far Can Draft Trees Go?
**Establishing and Approaching the Throughput Oracle in Speculative Decoding**

[Full paper with technical appendices](paper.pdf) · [BibTeX](citation.bib) · [Online throughput data](throughput.csv)

Chang Han\*, Yijie Hu\*, Wenhan Yu†, Songtao Guo†, Ziyu Cheng, JingLing Liu  
Chongqing University · AAAI 2027 · \* Equal contribution · † Corresponding authors

## Reading guide

| Question | Main argument | Supporting material |
|---|---|---|
| Why does a larger draft sometimes slow down decoding? | [§1 · Fig. 1](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=1) | [§5.2 · PanGu on Ascend](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=6) |
| How can one verification record score many subtrees? | [§4.2 · Path probabilities](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=3) | [Appendix D · Oracle algorithm](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=17) |
| How do we know when to stop searching? | [§4.2 · Optimality certificate](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=4) | [Appendix H.8 · Exhaustive checks](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=29) |
| Can a few shapes capture most of the Oracle value? | [§4.3 · Shared portfolio](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=5) | [Appendix H.14 · Exact subset values](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=31) |
| Does one frozen shape generalize across workloads? | [Table 1 · Deployment](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=6) | [Appendix H.5 · End-to-end throughput](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=26) |
| How much does topology matter for a fixed budget? | [Fig. 4 · Topology comparisons](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=7) | [Appendix H.16 · Matched states](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=34) |

The [CSV](throughput.csv) transcribes the Native EAGLE-3 and Frozen K=1 rows of Table 3. Each entry is the prompt-mean throughput of a complete decode. The gain is 100 × (Frozen / Native − 1). Averaging the 15 relative gains gives 9.2%.

[Project home](../) · [Interactive walkthrough](https://changhancqu.github.io/DraftTreeOracle/demo/) · [Python example](../code/)

The PDF is the authors’ extended version of the paper accepted to the Forty-First AAAI Conference on Artificial Intelligence. Copyright © 2027, Association for the Advancement of Artificial Intelligence (www.aaai.org). All rights reserved.

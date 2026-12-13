<h1 align="center">How Far Can Draft Trees Go?</h1>
<p align="center"><strong>Establishing and Approaching the Throughput Oracle in Speculative Decoding</strong></p>

<p align="center">
  Chang Han<sup>*</sup> · Yijie Hu<sup>*</sup> · Wenhan Yu<sup>†</sup> · Songtao Guo<sup>†</sup> · Ziyu Cheng · JingLing Liu<br>
  Chongqing University &nbsp; · &nbsp; <strong>AAAI 2027</strong><br>
  <sup>*</sup> Equal contribution &nbsp; <sup>†</sup> Corresponding authors
</p>

<p align="center">
  <a href="https://changhancqu.github.io/DraftTreeOracle/"><strong>Project page</strong></a> &nbsp; | &nbsp;
  <a href="paper.pdf">Paper &amp; appendices</a> &nbsp; | &nbsp;
  <a href="https://changhancqu.github.io/DraftTreeOracle/#example">Oracle walkthrough</a> &nbsp; | &nbsp;
  <a href="https://changhancqu.github.io/DraftTreeOracle/?lang=zh#example">中文动画</a> &nbsp; | &nbsp;
  <a href="#citation">Citation</a>
</p>

[![From a draft tree to the throughput Oracle](preview.gif)](https://changhancqu.github.io/DraftTreeOracle/#example)

*Selected scenes from the walkthrough. [Follow the nine-step Oracle walkthrough](https://changhancqu.github.io/DraftTreeOracle/#example) or try the [introductory animation](https://changhancqu.github.io/DraftTreeOracle/primer.html#example).*

## Overview

**A tree can commit more tokens per step and still decode more slowly.** What matters is how many tokens it commits per second.

We use a verification record and a device-time model to find the highest-throughput legal tree for each recorded state. This offline Oracle tells us how much room there is to improve. For deployment, we optimize one tree topology across states and reuse it throughout decoding. Across three models and five workloads on H800, this frozen tree improved throughput over native EAGLE-3 by **9.2% on average** and **up to 24.4%** (Appendix H.5).

## Selected results

| Question | Result | Evidence |
|---|---|---|
| Does one frozen tree speed up decoding? | **+9.2%** mean throughput and **+24.4%** peak over native EAGLE-3 across 15 H800 settings | [Table 3](https://changhancqu.github.io/DraftTreeOracle/paper.pdf#page=26) |
| How much does the shape matter at the same node budget? | **+18.49%** over the fixed control on 80 matched loop-8 states | [Appendix H.16](https://changhancqu.github.io/DraftTreeOracle/paper.pdf#page=34) |
| Does the solver recover the optimum? | The same values and trees as exhaustive search in **12/12** small cases | [Solver audit](https://changhancqu.github.io/DraftTreeOracle/paper.pdf#page=29) |
| How much of the eight-tree value is retained offline? | **94.45%** with one tree and **99.55%** with four, using hindsight assignments | [Appendix H.14](https://changhancqu.github.io/DraftTreeOracle/paper.pdf#page=31) |

## Code availability

The current code is a proof-of-concept demo of the Oracle update. We are preparing the full implementation and will release it after the paper is officially published.

### Run the demo

[oracle.py](oracle.py) illustrates **one Dinkelbach update** from Section 4.2, using three fixed examples. It runs with Python 3 and the standard library. All inputs below are illustrative.

```sh
python oracle.py
```

At the same decoding state, suppose each tree has the following expected progress and modeled loop time. Start at tree A’s rate of 192 tokens/s. The last column asks how many extra tokens each tree commits relative to that rate in the same time.

| Tree | Expected tokens | Time (ms) | Tokens/s | Surplus (tokens) |
|:--|--:|--:|--:|--:|
| A | 1.92 | 10.0 | 192.00 | 0.000 |
| B | 2.34 | 11.5 | 203.48 | +0.132 |
| C | 2.50 | 13.0 | 192.31 | +0.004 |

Tree B has the largest surplus, so its rate becomes the next target. For example, 2.34 − 192 × 0.0115 = 0.132 tokens. The [Oracle walkthrough](https://changhancqu.github.io/DraftTreeOracle/#oracle-solve) illustrates the stopping criterion on a larger example.

This release includes the worked example with fixed inputs. See Section 4.2 for the full optimization method.



## Where to find the details

| Question | Where to look |
|---|---|
| Which ordered trees can the executor use? | Section 3.1 and Appendix A |
| How does one verification record support many candidate trees? | Section 4.2 and Appendix D.1 |
| How does a shared tree approximate statewise choices? | Section 4.3 and Appendix E |
| How are complete decodes and fixed-state measurements evaluated? | Appendices H.5 and H.16 |

## Citation

```bibtex
@misc{han2027howfar,
  author       = {Han, Chang and Hu, Yijie and Yu, Wenhan and Guo, Songtao and Cheng, Ziyu and Liu, JingLing},
  title        = {{How Far Can Draft Trees Go? Establishing and Approaching the Throughput Oracle in Speculative Decoding}},
  year         = {2027},
  howpublished = {Proceedings of the Forty-First {AAAI} Conference on Artificial Intelligence},
  note         = {Forthcoming}
}
```

The PDF is the authors’ extended version of the paper accepted to the Forty-First AAAI Conference on Artificial Intelligence. Copyright © 2027, Association for the Advancement of Artificial Intelligence (www.aaai.org). All rights reserved.


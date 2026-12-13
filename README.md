<h1 align="center">How Far Can Draft Trees Go?</h1>
<p align="center"><strong>Establishing and Approaching the Throughput Oracle in Speculative Decoding</strong></p>

<p align="center">
  Chang Han<sup>*</sup> · Yijie Hu<sup>*</sup> · Wenhan Yu<sup>†</sup> · Songtao Guo<sup>†</sup> · Ziyu Cheng · JingLing Liu<br>
  Chongqing University &nbsp; · &nbsp; <strong>AAAI 2027 · Main Track</strong><br>
  <sup>*</sup> Equal contribution &nbsp; <sup>†</sup> Corresponding authors
</p>

<p align="center">
  <a href="https://changhancqu.github.io/DraftTreeOracle/"><strong>Project page</strong></a> &nbsp; · &nbsp;
  <a href="https://changhancqu.github.io/DraftTreeOracle/?lang=zh">中文主页</a> &nbsp; · &nbsp;
  <a href="paper/paper.pdf">Paper &amp; appendices</a> &nbsp; · &nbsp;
  <a href="https://changhancqu.github.io/DraftTreeOracle/demo/">Animations</a> &nbsp; · &nbsp;
  <a href="code/">Python demo</a> &nbsp; · &nbsp;
  <a href="#citation">BibTeX</a>
</p>

**Can we solve for the fastest draft tree and prove that it is optimal?** Tuning tells us which configuration ran fastest among those we tried. How much speed might we still be leaving on the table?

We build a **throughput Oracle** to measure that gap, then optimize a **portfolio of up to K reusable tree shapes** to carry the gains over to new requests. With just one frozen shape, throughput improved by **9.2% on average** and **up to 24.4%** over native EAGLE-3 across 15 H800 comparisons.

[![Animated walkthrough of how the throughput Oracle selects a tree](demo/preview.gif)](https://changhancqu.github.io/DraftTreeOracle/demo/#oracle-solve)

<p align="center"><a href="https://changhancqu.github.io/DraftTreeOracle/demo/">Watch all nine steps</a> &nbsp; · &nbsp; <a href="https://changhancqu.github.io/DraftTreeOracle/demo/?lang=zh">中文演示</a> &nbsp; · &nbsp; <a href="https://changhancqu.github.io/DraftTreeOracle/demo/primer.html#example">Start with the basics</a></p>

## From a certified optimum to a reusable tree

**1. What is the best throughput a tree can deliver?** For a recorded decoding state, one verification pass over a proposal supertree lets us score the expected progress of its legal subtrees. A device model estimates their execution time. At a proposed rate, the solver asks whether *any* legal tree could commit more tokens in the same time. Once the maximum surplus is zero, the rate is optimal for this domain and time model. That exact offline solution gives a practical estimate of the ceiling for tree optimization. [See the certificate →](https://changhancqu.github.io/DraftTreeOracle/demo/#oracle-solve)

**2. How much of that value can we keep on new requests?** Different trees can reach nearly identical throughput. We therefore optimize the throughput a small set of shared shapes can deliver across states. We solve the single-tree problem exactly. For larger portfolios we alternate between assigning states to trees and optimizing each group's tree. At deployment, a frozen tree fixes the branch layout while the draft model fills it with new tokens at each step. [Explore the portfolio →](https://changhancqu.github.io/DraftTreeOracle/demo/#portfolio-value)

## Selected results

| Question | Finding | Evidence |
|---|---|---|
| Does the solver find the optimum? | The optimal value and tree matched exhaustive search in **12 of 12** small cases. | [App. H.8](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=29) |
| How much of the eight-tree Oracle value survives offline? | **94.45%** with one tree and **99.55%** with four, choosing the best member for each state in hindsight. | [App. H.14](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=31) |
| Does one frozen tree generalize across workloads? | Higher throughput in **15 of 15** complete-decode comparisons against native EAGLE-3 on H800. | [Table 3](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=26) · [CSV](paper/throughput.csv) |
| What happens on Ascend? | On PanGu-7B, mean throughput rose **21.1%** across four workloads at T = 0. | [Table 1](https://changhancqu.github.io/DraftTreeOracle/paper/paper.pdf#page=6) |

[Explore the experiments and matched-budget comparison →](https://changhancqu.github.io/DraftTreeOracle/#results)

## Repository guide

| Directory | Contents |
|---|---|
| [paper/](paper/) | Extended paper, technical appendices, reading guide, throughput data and BibTeX |
| [demo/](demo/) | Nine-step Oracle walkthrough, seven-step primer and animation assets |
| [code/](code/) | Standalone Python example and worked calculation |

## Code availability

The current code is a proof-of-concept demo of one Dinkelbach update. We are preparing the full implementation and will release it after the paper is officially published.

```sh
python code/oracle.py
```

[Follow the calculation](code/) with Python 3 and the standard library.

## Citation

[Download BibTeX](paper/citation.bib)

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

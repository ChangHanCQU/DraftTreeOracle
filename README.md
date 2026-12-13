# How Far Can Draft Trees Go?
### Establishing and Approaching the Throughput Oracle in Speculative Decoding

**AAAI 2027 · Main Track** &nbsp; · &nbsp; Chongqing University

Chang Han\*, Yijie Hu\*, Wenhan Yu†, Songtao Guo†, Ziyu Cheng, JingLing Liu  
\* Equal contribution &nbsp; · &nbsp; † Corresponding authors

[Project page](https://changhancqu.github.io/DraftTreeOracle/) · [Extended paper with appendices](paper.pdf) · [One update in Python](oracle.py) · [BibTeX](citation.bib)

A larger draft tree can commit more tokens and still slow decoding down. Which branches earn back the time they cost?

We use a verification record and a device-time model to find the highest-throughput legal tree for each recorded state. This offline Oracle tells us how much room there is to improve. For deployment, we optimize one tree topology across states and reuse it throughout decoding. Across three models and five workloads on H800, this frozen tree improved throughput over native EAGLE-3 by **9.2% on average** and **up to 24.4%** (Appendix H.5).

## Watch the tree grow

[Play the animation](https://changhancqu.github.io/DraftTreeOracle/#example) in English or [中文](https://changhancqu.github.io/DraftTreeOracle/?lang=zh#example). You can also open `index.html` offline. Drag the timeline to pause on a calculation, replay a chapter, or select half speed.

Follow two continuations of “I’d like to drink …” through a worked example. A single verification pass can commit several tokens along one path. The word “with” has a different chance of being committed after “tea” than after “coffee”. Watch each path add to the expected token count, then compare how long the three trees take. The tree that commits the most tokens per loop falls behind once we count time.

The **Oracle** chapter shows how a faster tree sets a new target. **Sharing** changes the words while keeping the ranked positions in view. **Portfolio** switches from illustrative numbers to the offline comparison in Appendix H.14.

## A numerical example in Python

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

Tree B has the largest surplus, so its rate becomes the next target. For example, 2.34 − 192 × 0.0115 = 0.132 tokens. In the second half of **Oracle**, watch the largest surplus fall to zero.

The example starts from given scores. The paper describes how to obtain them and how to search legal trees. This repository contains the worked example only. It does not include the experimental solver or reproduce the hardware benchmarks.



## Reading guide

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


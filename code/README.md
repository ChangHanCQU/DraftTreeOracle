# Oracle update · Python example



The current code is a proof-of-concept demo of the Oracle update. We are preparing the full implementation and will release it after the paper is officially published.

## Run inside this directory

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

Tree B has the largest surplus, so its rate becomes the next target. For example, 2.34 − 192 × 0.0115 = 0.132 tokens. The [Oracle walkthrough](https://changhancqu.github.io/DraftTreeOracle/demo/#oracle-solve) illustrates the stopping criterion on a larger example.

This release includes the worked example with fixed inputs. See [Section 4.2](../paper/paper.pdf#page=4) for the full optimization method.




[Project home](../) · [Interactive derivation](https://changhancqu.github.io/DraftTreeOracle/demo/#shared-model)

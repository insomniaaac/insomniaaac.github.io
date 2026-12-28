---
title: "When 90% overlap misses an event"
date: 2026-12-28
summary: "What a short gap between two video moments tells us about temporal grounding."
---

A man stands by a lake, talking to the camera. The video cuts away and returns to him. If you ask an editor for **every** appearance of that action, a single long clip forces the editor to find the cuts all over again.

This is the difference between finding a relevant part of a video and enumerating the moments it contains. In [Towards One-to-Many Temporal Grounding](https://arxiv.org/abs/2606.06294), one query can have several disjoint answers. The gap between them carries information.

## Read the gaps

In the figure below, choose **Lake**. Follow the reference row all the way to the right. There is a short third interval. Switch between supervised fine-tuning (SFT) and reinforcement learning (RL). Both predictions cover much of the first two events. Both miss the last one.

```demo
omtg
```

Now try **Newspapers**. The SFT prediction splits the second occurrence. The RL row brings those pieces together. These two cases show why checking only the best-looking example gives a misleading impression of reliability. The bars are traced from the [project figure](/assets/lab/qual.png), so use them to inspect event structure, not to reproduce exact scores.

## A counterexample in ten seconds

Consider a separate, **constructed** example. Suppose the reference is [0, 4) and [5, 10) seconds. A model returns [0, 10). Treat the intervals on each side as a set of covered times. Their intersection lasts nine seconds and their union lasts ten.

```text
Reference   ████·█████     2 events
Prediction  ██████████     1 event
Overlap     9 / 10 = 0.90
```

Shrink the gap to a tenth of a second and the overlap rises to 0.99. The event count is still wrong. Conversely, returning [0, 1) and [1, 2) as two entries would give the right number of entries while missing the later event entirely.

The paper separates the questions. **Count Accuracy** checks whether the predicted number matches the reference. **Effective Temporal F1** requires the right count and evaluates localization. The coverage arithmetic above illustrates what can go wrong with overlap alone. It is not an implementation of EtF1.

## What training needs to teach

The [training recipe](https://insomniaaac.github.io/OMTG/) starts from a Qwen3-VL baseline. SFT on OMTG-56K teaches the model to emit multiple intervals. During GRPO, temporal supervision addresses overlap and counting. A caption reward also checks whether intermediate descriptions account for the occurrences and distinguish them in context. A useful caption can say *what changed between visits*.

| Training stage | EtF1 on OMTG Bench |
| --- | ---: |
| Starting model | 0.21 |
| After SFT | 34.81 |
| After RL | 43.65 |

These are the [reported results](https://insomniaaac.github.io/OMTG/). The last step adds 8.84 points across the benchmark. The lake example is a reminder that this aggregate gain does not guarantee recall of a short final event in any particular clip.

## A practical evaluation habit

When reviewing a failure, first mark each return to the action. Then label each error as a missed event, a spurious split, a merge across a gap, or a boundary shift. That small change in workflow tells you whether to investigate event enumeration or timestamp precision next.

[Paper](https://arxiv.org/abs/2606.06294) · [Project and figures](https://insomniaaac.github.io/OMTG/) · [Training dataset](https://huggingface.co/datasets/insomnia7/omtg56k)

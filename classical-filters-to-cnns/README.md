# From Classical Filters to Convolutional Neural Networks

Jo Cichon

A short whiteboard-animation tutorial on one of the biggest conceptual shifts in computer vision: moving from filters that people design by hand to features that networks learn from data.

## What the tutorial covers

1. **Hand-crafted filters.** Sobel (edges), Gaussian (smoothing), and median (salt-and-pepper noise) filters: interpretable and predictable, but limited to features we already know how to describe.
2. **Gabor filters.** A sinusoid inside a Gaussian envelope, tuned to an orientation and frequency, as a bridge between classical filtering and biologically inspired feature extraction.
3. **The visual cortex hierarchy.** From V1's edge- and orientation-sensitive cells through V2, V3, and V4 to object recognition in the inferotemporal cortex, and how that hierarchy inspired CNNs.
4. **How CNNs learn.** Layers of learnable filters refined by backpropagation and a loss function, building from edges to complex patterns.
5. **A hybrid approach.** Research that combines frozen Gabor filters with CNN architectures to improve low-level feature extraction and build in biological priors.

**Video:** [Classical Filters to CNNs on YouTube](https://youtu.be/0IIiirhxZrE) · Script: [`script.md`](script.md) · Illustrations: [`illustrations/`](illustrations/)

| | |
|---|---|
| ![Hand-crafted filters](illustrations/02-classical-filters.webp) | ![A Gabor filter: a sine wave multiplied by a Gaussian envelope](illustrations/04-gabor-filter.webp) |
| ![The visual cortex hierarchy](illustrations/06-visual-cortex-hierarchy.webp) | ![A CNN with frozen Gabor filters in its first layer](illustrations/09-cnn-with-frozen-gabor-filters.webp) |

## Reflection

I learned how Gabor filters work. I could have made a tutorial just on Gabor filters, but I wanted to show the evolution from classical filters to CNNs. This project gave me a better idea of how CNNs work overall. I am particularly fascinated by the crossover in the limits of our understanding of CNNs and the visual cortex. My intent was to describe how we made the jump from classical filters to CNNs, but it is more complicated than a simple step forward in development. It was challenging to know how deep to go into any one aspect. I wanted to keep it balanced, but that left some parts feeling only half-explained. My original script was over 25 minutes long!

I used VideoScribe for this project. I wanted more animation than a typical PowerPoint presentation. The program was relatively easy to learn, but it required a lot of detail, layers, and image creation. It was time-consuming, but I'm happy with the result.

## Use of large language models

I used ChatGPT and Claude as collaborative brainstorming and revision tools. They assisted with script refinement, technical clarification, visual brainstorming, image generation, and readability. All final design decisions, scripting choices, visual selections, and conceptual framing were my own.

## References

- Anuj Shah, [Through the Eyes of Gabor Filter](https://medium.com/@anuj_shah/through-the-eyes-of-gabor-filter-17d1fdb3ac97), Medium
- [Gabor filter](https://en.wikipedia.org/wiki/Gabor_filter), Wikipedia
- S. Luan, C. Chen, B. Zhang, J. Han, and J. Liu, "[Gabor Convolutional Networks](https://ieeexplore.ieee.org/document/8357578)," *IEEE Transactions on Image Processing*, vol. 27, no. 9, pp. 4357–4366, Sept. 2018, doi: 10.1109/TIP.2018.2835143.

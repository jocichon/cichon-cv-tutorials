# Computer Vision Tutorials

Teaching materials by Jo Cichon that explain core computer vision ideas to learners: short videos, slides, scripts, and interactive tools.

| Tutorial | What's inside |
|----------|---------------|
| [**Understanding Median Filters for Salt-and-Pepper Noise Removal**](median-filter/) | A [teaching video](https://youtu.be/Ie1TU3EFY7A), slides, a demo script, an **interactive web tool** for exploring how filters compute pixel values, and a Python program that compares mean and median filtering on real photos |
| [**From Classical Filters to Convolutional Neural Networks**](classical-filters-to-cnns/) | A [whiteboard-animation video](https://youtu.be/0IIiirhxZrE) tracing the path from hand-crafted filters, through Gabor filters and the visual cortex, to learned CNN features; script and illustrations |

## Try the interactive tool

Open [`median-filter/interactive-filter-tool/index.html`](median-filter/interactive-filter-tool/index.html) in a browser. It is plain HTML, CSS, and JavaScript with no dependencies.

Once GitHub Pages is enabled for this repository (Settings → Pages → Deploy from a branch → `main` / root), it is also available at `https://jocichon.github.io/cichon-cv-tutorials/`.

## Repository structure

```
cichon-cv-tutorials/
├── index.html                       GitHub Pages landing page
├── median-filter/
│   ├── interactive-filter-tool/     Pixel calculator and filter demo (HTML/CSS/JS)
│   ├── noise-applicator/            Python + OpenCV noise and filter comparison
│   └── docs/                        Slides (PDF) and demo script
└── classical-filters-to-cnns/
    ├── script.md                    Narration script
    └── illustrations/               Diagrams used in the video
```

# Understanding Median Filters for Salt-and-Pepper Noise Removal

Jo Cichon

A tutorial on the median filter and why it is so effective against salt-and-pepper noise. It is made up of a teaching video, a slide deck, an interactive web tool, and a small Python program that generates the example images.

## What the tutorial covers

- An overview of image filters
- Pixel-wise filters vs. spatial filters
- Linear vs. nonlinear filters
- How the median filter works, demonstrated with the pixel calculator
- When the median filter is most effective, and where it is limited
- How the median filter preserves edges

**Video:** [Median Filters on YouTube](https://youtu.be/Ie1TU3EFY7A) · Slides: [`docs/Median_Filter_Slides.pdf`](docs/Median_Filter_Slides.pdf) · Demo narration: [`docs/demo-script.md`](docs/demo-script.md)

## Interactive filter tool

[`interactive-filter-tool/`](interactive-filter-tool/) is a browser tool for seeing how spatial filters operate on pixel neighborhoods. Open `index.html`; there are no dependencies.

**Pixel calculator.** Enter values into a small grid representing a pixel neighborhood, choose a filter, and see both the resulting output value and the step-by-step math used to compute it. Supported filters: mean, Gaussian, median, Sobel X, and Sobel Y.

**Filter demo.** Shows a sliding window moving across an image:

- Adjustable kernel size
- A choice of filter types
- Highlighting of the current neighborhood
- Real-time computation of the filtered output
- A button that adds salt-and-pepper noise

## Noise applicator (Python)

[`noise-applicator/salt-n-pepper.py`](noise-applicator/salt-n-pepper.py) uses OpenCV to load an image, add salt-and-pepper noise, and apply both mean and median filtering, then saves the four versions for comparison:

```bash
pip install opencv-python numpy
cd noise-applicator
python salt-n-pepper.py images/orange-cat-on-shelf.jpeg
```

It opens a window for each version and saves them to `output/` (run it from `noise-applicator/` so that folder resolves). The results show the key difference: the mean filter smooths the image but spreads outliers into their neighbors, while the median filter removes impulse noise and keeps edges sharp. Example inputs, all my own images, are in `noise-applicator/images/`, and sample outputs are in `noise-applicator/output/`. [`checkerboard.py`](noise-applicator/checkerboard.py) generates the checkerboard test image.

## Reflection

This project involved creating a short teaching video explaining the median filter and its role in reducing noise in images. Preparing the material required me to move beyond simply understanding the algorithm and instead focus on how to clearly explain the concept to someone else.

One of the most valuable parts of the process was creating the interactive tool used to visualize how filtering works. Building these tools not only helped me explain the median filter more clearly, but also deepened my understanding of spatial filters in general. Seeing pixel neighborhoods update in real time made the mechanics of sliding windows and local computations much more intuitive.

Similarly, creating the small Python program allowed me to load any image and immediately observe the effects of adding salt-and-pepper noise and applying different filters. This experimentation strengthened my understanding of edge preservation and helped clarify when the median filter performs well and when a mean filter might be more effective.

In truth, I spent far more time on this project than I originally planned. I found the process so rewarding that I kept wanting to add to it, and I was back in my comfort zone with Python. While I struggled with scope and time management, the result is a project that will remain useful to me well beyond its original purpose.

## Acknowledgements

- **OpenCV** was used to experiment with image filtering and generate example images demonstrating the effects of different filters.
- **ChatGPT (OpenAI)** was used as a learning aid. It helped brainstorm explanations, refine slide narratives, troubleshoot environment setup issues, and generate portions of the JavaScript used in the interactive demonstrations. I relied more heavily on AI assistance for the JavaScript interface, a language I use less frequently. All conceptual explanations and design decisions were my own.

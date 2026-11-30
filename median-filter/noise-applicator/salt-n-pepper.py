"""
Project: Median Filter Tutorial
File: noise-applicator/salt-n-pepper.py

Purpose: This file applies salt and pepper noise to an image and 
    demonstrates the effect of mean and median filters on the noisy image.

Author: Jo Cichon
Last Updated: 03/12/2026
"""
import sys
import os
import cv2
import numpy as np

# Configuration
NOISE_PROBABILITY = 0.08
DISPLAY_SCALE = 0.5
MEAN_KERNEL_SIZE = (7, 7)
MEDIAN_KERNEL_SIZE = 7

def add_salt_pepper(img, prob=NOISE_PROBABILITY):
    """ Add salt and pepper noise to an image."""
    noisy = img.copy()
    rnd = np.random.rand(img.shape[0], img.shape[1])

    noisy[rnd < prob/2] = [0,0,0]
    noisy[rnd > 1-prob/2] = [255,255,255]

    return noisy


def demo(file_name):
    """ Run the demo on a given image file."""
    img = cv2.imread(file_name)

    noise = add_salt_pepper(img)

    mean = cv2.blur(noise, MEAN_KERNEL_SIZE)
    median = cv2.medianBlur(noise, MEDIAN_KERNEL_SIZE)

    img_original = cv2.resize(img, None, fx=DISPLAY_SCALE, fy=DISPLAY_SCALE)
    noise = cv2.resize(noise, None, fx=DISPLAY_SCALE, fy=DISPLAY_SCALE)
    mean = cv2.resize(mean, None, fx=DISPLAY_SCALE, fy=DISPLAY_SCALE)
    median = cv2.resize(median, None, fx=DISPLAY_SCALE, fy=DISPLAY_SCALE)

    # Save outputs
    cv2.imwrite("output/original.png", img)
    cv2.imwrite("output/noise.png", noise)
    cv2.imwrite("output/mean.png", mean)
    cv2.imwrite("output/median.png", median)

    # Display results
    cv2.imshow("original", img_original)
    cv2.imshow("noise", noise)
    cv2.imshow("mean", mean)
    cv2.imshow("median", median)

    cv2.waitKey(0)
    cv2.destroyAllWindows()

if __name__ == "__main__":

    # Require exactly one argument
    if len(sys.argv) != 2:
        print("Usage: python salt-n-pepper.py <image_path>")
        sys.exit(1)

    image_path = sys.argv[1]

    # Check file exists
    if not os.path.isfile(image_path):
        print(f"Error: file '{image_path}' not found.")
        sys.exit(1)

    demo(image_path)

# Example usage:
# python salt-n-pepper.py images/checkerboard.png
# python salt-n-pepper.py images/orange-cat-on-shelf.jpeg
# python salt-n-pepper.py images/star-trek-communicators.jpg
# python salt-n-pepper.py images/text-image.png
"""
Project: Median Filter Tutorial
File: noise-applicator/checkerboard.py

Purpose: Generates a synthetic checkerboard image used for demonstrating
    edge preservation in filtering experiments.

Author: Jo Cichon
Last Updated: 03/12/2026
"""

import numpy as np
import cv2

# Image configuration
size = 512
num_squares = 8
square = size // num_squares

# Create empty grayscale image
board = np.zeros((size, size), dtype=np.uint8)

# Fill alternating squares to form checkerboard
for i in range(num_squares):
    for j in range(num_squares):
        if (i + j) % 2 == 0:
            board[i*square:(i+1)*square, j*square:(j+1)*square] = 255

# Save generated image
cv2.imwrite("checkerboard.png", board)

# Display image
cv2.imshow("checkerboard", board)
cv2.waitKey(0)
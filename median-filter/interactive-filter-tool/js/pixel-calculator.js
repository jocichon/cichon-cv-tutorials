/**
Project: Median Filter Tutorial
File: interactive-filter-tool/js/pixel-calculator.js

Purpose: Interactive calculator for demonstrating how spatial filters
    (mean, median, Sobel) compute a new pixel value from its neighborhood.

Author: Jo Cichon
Last Updated: 03/12/2026
*/

const PixelCalculator = {

  size: 3,        // kernel size (3x3, 5x5, etc.)
  inputs: [],     // input pixel elements

  init() {

    // locate UI elements
    this.grid = document.getElementById("inputGrid")
    this.output = document.getElementById("outputMatrix")

    // kernel size selector
    document.getElementById("size").onchange = (e) => {
      this.size = parseInt(e.target.value)
      this.createGrid()
    }

    // expose buttons to global scope
    window.randomize = () => this.randomize()
    window.applyFilter = () => this.applyFilter()

    this.createGrid()

  },

  // create editable input grid
  createGrid() {

    this.inputs = []
    this.grid.innerHTML = ""
    this.grid.style.gridTemplateColumns = `repeat(${this.size},60px)`

    for (let i = 0; i < this.size * this.size; i++) {

      let cell = document.createElement("input")
      cell.type = "number"
      cell.min = 0
      cell.max = 255
      cell.className = "pixel"

      // highlight center pixel
      if (i === Math.floor(this.size * this.size / 2))
        cell.classList.add("center")

      // random initial value
      cell.value = Math.floor(Math.random() * 256)

      cell.oninput = () => this.updateCellColors()

      this.grid.appendChild(cell)
      this.inputs.push(cell)

    }

    this.updateCellColors()

  },

  // update grayscale display based on value
  updateCellColors() {

    this.inputs.forEach(cell => {

      let v = parseInt(cell.value) || 0
      v = Math.max(0, Math.min(255, v))

      cell.style.background = `rgb(${v},${v},${v})`
      cell.style.color = v < 120 ? "white" : "black"

    })

  },

  // fill grid with random pixel values
  randomize() {

    this.inputs.forEach(i => {
      i.value = Math.floor(Math.random() * 256)
    })

    this.updateCellColors()

  },

  // read numeric values from input grid
  readValues() {
    return this.inputs.map(i => parseInt(i.value) || 0)
  },

  // sample pixel with edge clamping
  getPixel(vals, r, c) {

    r = Math.max(0, Math.min(this.size - 1, r))
    c = Math.max(0, Math.min(this.size - 1, c))

    return vals[r * this.size + c]

  },

  // compute filtered value for pixel (r,c)
  computeFilter(vals, r, c, filter) {
    let radius = Math.floor(this.size / 2)
    let neighbors = []

    // collect neighborhood
    for (let dr = -radius; dr <= radius; dr++) {
      for (let dc = -radius; dc <= radius; dc++) {
        neighbors.push(this.getPixel(vals, r + dr, c + dc))
      }
    }

    if (filter === "median") {

      let sorted = [...neighbors].sort((a, b) => a - b)

      return {
        value: sorted[Math.floor(sorted.length / 2)],
        neighbors,
        sorted
      }

    }

    if (filter === "mean") {

      let sum = neighbors.reduce((a, b) => a + b, 0)

      return {
        value: sum / neighbors.length,
        neighbors,
        sum
      }

    }

    if (filter === "gauss") {

      let kernel = [
        1, 2, 1,
        2, 4, 2,
        1, 2, 1
      ]

      let sum = 0
      let steps = []

      for (let i = 0; i < 9; i++) {

        let prod = kernel[i] * neighbors[i]
        steps.push(kernel[i] + "*" + neighbors[i])
        sum += prod

      }

      return {
        value: sum / 16,
        neighbors,
        steps
      }

    }

    if (filter === "sobelx" || filter === "sobely") {

      // Sobel kernels
      let sobelx = [-1, 0, 1, -2, 0, 2, -1, 0, 1]
      let sobely = [-1, -2, -1, 0, 0, 0, 1, 2, 1]

      let kernel = filter === "sobelx" ? sobelx : sobely

      let sum = 0
      let steps = []

      // convolution steps
      for (let i = 0; i < 9; i++) {

        let prod = kernel[i] * neighbors[i]
        steps.push(kernel[i] + "*" + neighbors[i])
        sum += prod

      }

      return {
        value: sum,
        neighbors,
        steps
      }

    }

  },

  // draw output matrix
  drawMatrix(matrix) {

    this.output.innerHTML = ""
    this.output.style.gridTemplateColumns = `repeat(${this.size},60px)`

    matrix.forEach(v => {

      let cell = document.createElement("div")
      cell.className = "displayPixel"

      v = Math.max(0, Math.min(255, Math.round(v)))

      cell.style.background = `rgb(${v},${v},${v})`
      cell.style.color = v < 120 ? "white" : "black"

      cell.textContent = v

      this.output.appendChild(cell)

    })

  },

  // apply selected filter and display explanation
  applyFilter() {

  let filter = document.getElementById("filter").value
  let vals = this.readValues()

    // --- enforce 3x3 rule for Sobel and Gaussian ---
    if (
      (filter === "sobelx" || filter === "sobely" || filter === "gauss")
      && this.size !== 3
    ) {

      alert(filter.toUpperCase() + " filters use a 3×3 kernel. Switching kernel size to 3.")

      this.size = 3
      document.getElementById("size").value = 3
      this.createGrid()

      return

    }

  let center = Math.floor(vals.length / 2)
  let r = Math.floor(center / this.size)
  let c = center % this.size

  let result = this.computeFilter(vals, r, c, filter)

  // compute full filtered matrix
  let newMatrix = []

  for (let y = 0; y < this.size; y++) {
    for (let x = 0; x < this.size; x++) {
      newMatrix.push(this.computeFilter(vals, y, x, filter).value)
    }
  }

  this.drawMatrix(newMatrix)

  document.getElementById("mathCard").style.display = "block"

  let explanation = ""

  // median explanation
  if (filter === "median") {

    explanation =
      "MEDIAN FILTER\n\n" +
      "Neighborhood (" + this.size + "×" + this.size + "):\n" +
      result.neighbors.join(", ") + "\n\n" +
      "Sorted:\n" +
      result.sorted.join(", ") + "\n\n" +
      "Median = " + result.value

  }

  // mean explanation
  if (filter === "mean") {

    explanation =
      "MEAN FILTER\n\n" +
      "Neighborhood (" + this.size + "×" + this.size + "):\n" +
      result.neighbors.join(" + ") + "\n\n" +
      "Sum = " + result.sum + "\n\n" +
      "Mean = " + result.sum + " / " + result.neighbors.length +
      " = " + result.value.toFixed(2)
  }

  // gaussian explanation
  if (filter === "gauss") {

  explanation =
    "GAUSSIAN FILTER (3×3 Kernel)\n\n" +
    "Weights: [1 2 1; 2 4 2; 1 2 1]\n\n" +
    "Weighted sum:\n" +
    result.steps.join(" + ") +
    "\n\nNormalize by 16\n" +
    "Result = " + result.value.toFixed(2)
  }

  // sobel explanation
  if (filter === "sobelx" || filter === "sobely") {

    explanation =
      (filter === "sobelx"
        ? "SOBEL X FILTER (3×3 Kernel)"
        : "SOBEL Y FILTER (3×3 Kernel)") +
      "\n\nConvolution:\n" +
      result.steps.join(" + ") +
      "\n\nResult = " + result.value

  }

  document.getElementById("mathExplanation").textContent = explanation

}

}
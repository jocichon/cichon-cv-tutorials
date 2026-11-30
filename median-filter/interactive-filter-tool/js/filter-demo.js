/**
Project: Median Filter Tutorial
File: interactive-filter-tool/js/filter-demo.js

Purpose: Interactive tool for demonstrating spatial filters
(mean, median, Gaussian, Sobel) on a small grayscale grid.

Author: Jo Cichon
Last Updated: 03/12/2026
*/

const FilterDemo = {

  // -------------------
  // State
  // -------------------

  N: 11,
  input: [],
  k: 3,
  filter: "mean",

  // -------------------
  // Initialization
  // -------------------

  init() {

    this.gridIn = document.getElementById("gridIn")
    this.gridOut = document.getElementById("gridOut")

    this.input = this.defaultMatrix()

    // UI controls
    document.getElementById("filterSelect").onchange = e => {

      this.filter = e.target.value

      if ((this.filter === "sobelx" ||
          this.filter === "sobely" ||
          this.filter === "gauss") && this.k !== 3) {

        this.k = 3
        document.getElementById("kSize").value = 3
      }
    }

    document.getElementById("kSize").onchange = e => {
      this.k = parseInt(e.target.value)
    }

    document.getElementById("noise").onclick = () => this.addNoise()
    document.getElementById("reset").onclick = () => this.reset()
    document.getElementById("applyFilter").onclick = () => this.update()

    this.update()

  },

  // -------------------
  // Matrix generation
  // -------------------

  defaultMatrix() {

    let m = []

    for (let r = 0; r < this.N; r++) {
      for (let c = 0; c < this.N; c++) {

        let v = c < 5 ? 40 : 210
        m.push(v)

      }
    }

    // impulse noise examples
    m[2 * this.N + 2] = 255
    m[8 * this.N + 7] = 0

    return m

  },

  idx(r, c) {
    return r * this.N + c
  },

  // Sample pixel with edge clamping
  sample(r, c) {

    r = Math.max(0, Math.min(this.N - 1, r))
    c = Math.max(0, Math.min(this.N - 1, c))

    return this.input[this.idx(r, c)]

  },

  // Collect neighborhood values
  neighborhood(r, c) {

    let vals = []
    let half = Math.floor(this.k / 2)

    for (let dr = -half; dr <= half; dr++) {
      for (let dc = -half; dc <= half; dc++) {
        vals.push(this.sample(r + dr, c + dc))
      }
    }

    return vals

  },

  // -------------------
  // Filter kernels
  // -------------------

  kernelWeights() {

    if (this.filter === "mean")
      return Array(this.k * this.k).fill(1)

    if (this.filter === "gauss" && this.k === 3)
      return [1, 2, 1, 2, 4, 2, 1, 2, 1]

    if (this.filter === "sobelx")
      return [-1, 0, 1, -2, 0, 2, -1, 0, 1]

    if (this.filter === "sobely")
      return [-1, -2, -1, 0, 0, 0, 1, 2, 1]

    return null

  },

  // Apply filter to pixel
  applyFilter(r, c) {

      // Sobel and Gaussian only support 3×3 kernels
    if ((this.filter === "sobelx" ||
       this.filter === "sobely" ||
       this.filter === "gauss") && this.k !== 3) {

    return this.sample(r, c)

  }

    let vals = this.neighborhood(r, c)

    if (this.filter === "median") {

      let sorted = [...vals].sort((a, b) => a - b)
      return sorted[Math.floor(sorted.length / 2)]

    }

    let w = this.kernelWeights()

    if (!w) return this.sample(r, c)

    let sum = 0

    for (let i = 0; i < w.length; i++) {
      sum += w[i] * vals[i]
    }

    if (this.filter === "mean") sum /= w.length
    if (this.filter === "gauss") sum /= 16

    return Math.max(0, Math.min(255, Math.round(sum)))

  },

  // -------------------
  // Computation
  // -------------------

  computeOutput() {

    let out = []

    for (let r = 0; r < this.N; r++) {
      for (let c = 0; c < this.N; c++) {
        out.push(this.applyFilter(r, c))
      }
    }

    return out

  },

  // -------------------
  // Rendering
  // -------------------

  renderGrid(el, data) {

    el.innerHTML = ""
    el.style.gridTemplateColumns = `repeat(${this.N},var(--cell))`

    for (let r = 0; r < this.N; r++) {
      for (let c = 0; c < this.N; c++) {

        let v = data[this.idx(r, c)]

        let div = document.createElement("div")
        div.className = "cell"

        let bg = `rgb(${v},${v},${v})`
        let text = v < 120 ? "white" : "black"

        div.style.background = bg
        div.style.color = text
        div.textContent = v

        el.appendChild(div)

      }
    }

},

  // Recompute and redraw
  update() {

  const msg = document.getElementById("filterMessage")

  // Sobel and Gaussian only support 3×3 kernels
  if ((this.filter === "sobelx" ||
       this.filter === "sobely" ||
       this.filter === "gauss") && this.k !== 3) {

    msg.textContent =
      "Sobel and Gaussian filters only support a 3×3 kernel."

    // show unchanged output
    this.renderGrid(this.gridIn, this.input)
    this.renderGrid(this.gridOut, this.input)

    return
  }

  msg.textContent = ""

  let out = this.computeOutput()

  this.renderGrid(this.gridIn, this.input)
  this.renderGrid(this.gridOut, out)

  },


  // Add random salt & pepper noise
  addNoise() {

    for (let i = 0; i < this.input.length; i++) {

      if (Math.random() < 0.1)
        this.input[i] = Math.random() < 0.5 ? 0 : 255

    }

    this.update()

  },

  // Reset matrix
  reset() {

    this.input = this.defaultMatrix()
    this.update()

  }

}
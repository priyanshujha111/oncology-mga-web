import { useEffect, useRef, useState } from 'react'

// The logo area inside a hospital chip's plate, in CSS pixels. Every chip uses the same plate, so
// the strip looks even whatever each logo's shape; a wide logo fills the width, a square one the height.
// Must match the plate's size less its padding (hospitalPlateClass in Home.jsx).
const LOGO_BOX = { width: 68, height: 32 }

// Hospital logos arrive at anything from ~200px to ~2000px wide. Shrinking them that far in one go,
// inside a strip that is always moving (where browsers use their fastest, roughest scaling), leaves
// them soft. So each logo is scaled once, in halving steps, to the exact number of screen pixels it
// covers, and drawn 1:1 from then on. It is never drawn bigger than the original, so a small logo
// stays sharp, just smaller.

const images = new Map() // url -> Promise<HTMLImageElement>

function loadImage(url) {
  if (!images.has(url)) {
    images.set(
      url,
      new Promise((resolve, reject) => {
        const image = new Image()
        image.referrerPolicy = 'no-referrer'
        image.decoding = 'async'
        image.onload = () => (image.naturalWidth > 0 ? resolve(image) : reject(new Error('Empty image')))
        image.onerror = () => reject(new Error(`Could not load ${url}`))
        image.src = url
      }),
    )
  }
  return images.get(url)
}

// Size the logo is shown at, in CSS pixels: fitted inside LOGO_BOX, keeping its shape.
function fitSize(image, ratio) {
  const scale = Math.min(
    LOGO_BOX.width / image.naturalWidth,
    LOGO_BOX.height / image.naturalHeight,
    1 / ratio, // never more screen pixels than the image has
  )
  return {
    width: Math.max(1, Math.round(image.naturalWidth * scale)),
    height: Math.max(1, Math.round(image.naturalHeight * scale)),
  }
}

// Draws `image` into `canvas` at pixelWidth × pixelHeight, halving the size step by step first.
function drawScaled(canvas, image, pixelWidth, pixelHeight) {
  let source = image
  let width = image.naturalWidth
  let height = image.naturalHeight

  while (width / 2 >= pixelWidth && height / 2 >= pixelHeight) {
    width = Math.round(width / 2)
    height = Math.round(height / 2)
    const step = document.createElement('canvas')
    step.width = width
    step.height = height
    const context = step.getContext('2d')
    context.imageSmoothingQuality = 'high'
    context.drawImage(source, 0, 0, width, height)
    source = step
  }

  canvas.width = pixelWidth
  canvas.height = pixelHeight
  const context = canvas.getContext('2d')
  context.imageSmoothingQuality = 'high'
  context.clearRect(0, 0, pixelWidth, pixelHeight)
  context.drawImage(source, 0, 0, pixelWidth, pixelHeight)
}

// Screen pixels per CSS pixel; changes when the page is zoomed or moved to another screen.
function useDevicePixelRatio() {
  const [ratio, setRatio] = useState(() => window.devicePixelRatio || 1)

  useEffect(() => {
    const query = window.matchMedia(`(resolution: ${ratio}dppx)`)
    const update = () => setRatio(window.devicePixelRatio || 1)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [ratio])

  return ratio
}

// Renders the logo, or nothing until it is ready. Calls onError if it cannot be loaded, so the chip
// can show the hospital's initial instead of a broken image.
export default function HospitalLogo({ src, onError }) {
  const canvasRef = useRef(null)
  const ratio = useDevicePixelRatio()
  const [size, setSize] = useState(null)
  // Kept in a ref so a new callback from the parent does not redraw the logo.
  const onErrorRef = useRef(onError)
  useEffect(() => {
    onErrorRef.current = onError
  })

  useEffect(() => {
    let active = true

    loadImage(src)
      .then((image) => {
        if (!active || !canvasRef.current) return
        const fitted = fitSize(image, ratio)
        drawScaled(canvasRef.current, image, Math.round(fitted.width * ratio), Math.round(fitted.height * ratio))
        setSize(fitted)
      })
      .catch(() => {
        if (active) onErrorRef.current()
      })

    return () => {
      active = false
    }
  }, [src, ratio])

  // The canvas's width and height attributes are set in drawScaled to the exact screen pixels it
  // covers, and its CSS size to the fitted logo size, so the browser never rescales it.
  return (
    <canvas
      ref={canvasRef}
      style={size ? { width: size.width, height: size.height } : undefined}
      className={size ? 'block' : 'hidden'}
    />
  )
}

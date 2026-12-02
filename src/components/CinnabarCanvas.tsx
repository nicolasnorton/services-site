import { useEffect, useRef } from 'react'

interface EmberParticle {
  t: number
  lane: number
  speed: number
  size: number
  alpha: number
  offset: number
}

export function CinnabarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let disposed = false
    let rafId = 0
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const particles: EmberParticle[] = Array.from({ length: 76 }, (_, i) => ({
      t: (i * 0.037) % 1,
      lane: i % 6,
      speed: 0.035 + (i % 5) * 0.012,
      size: 0.8 + (i % 3) * 0.55,
      alpha: 0.25 + (i % 4) * 0.16,
      offset: ((i * 19) % 40) - 20,
    }))

    function resize() {
      const parent = canvas!.parentElement
      const w = parent ? parent.clientWidth : window.innerWidth
      const h = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      canvas!.style.width = `${w}px`
      canvas!.style.height = `${h}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function onPointerMove(e: PointerEvent) {
      if (prefersReduced) return
      const rect = canvas!.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }

    function drawSlashMonolith(cx: number, cy: number, scale: number) {
      ctx!.save()
      ctx!.translate(cx, cy)

      const slashW = 34 * scale
      const slashH = 220 * scale
      const skew = 76 * scale
      const gap = 52 * scale

      // Crimson ambient backplate behind the // monolith
      const aura = ctx!.createRadialGradient(0, 0, 10, 0, 0, 260 * scale)
      aura.addColorStop(0, 'rgba(232, 93, 78, 0.26)')
      aura.addColorStop(0.45, 'rgba(217, 59, 43, 0.11)')
      aura.addColorStop(1, 'rgba(5, 5, 5, 0)')
      ctx!.fillStyle = aura
      ctx!.beginPath()
      ctx!.arc(0, 0, 260 * scale, 0, Math.PI * 2)
      ctx!.fill()

      const drawBar = (offsetX: number) => {
        const x0 = offsetX - slashW / 2
        const yTop = -slashH / 2
        const yBot = slashH / 2

        ctx!.beginPath()
        ctx!.moveTo(x0 + skew, yTop)
        ctx!.lineTo(x0 + skew + slashW, yTop)
        ctx!.lineTo(x0 + slashW, yBot)
        ctx!.lineTo(x0, yBot)
        ctx!.closePath()

        const metalGrad = ctx!.createLinearGradient(x0, yTop, x0 + skew + slashW, yBot)
        metalGrad.addColorStop(0, 'rgba(255, 255, 255, 0.22)')
        metalGrad.addColorStop(0.32, 'rgba(38, 28, 28, 0.92)')
        metalGrad.addColorStop(0.68, 'rgba(18, 12, 12, 0.96)')
        metalGrad.addColorStop(1, 'rgba(255, 92, 88, 0.34)')
        ctx!.fillStyle = metalGrad
        ctx!.fill()

        ctx!.strokeStyle = 'rgba(255, 92, 88, 0.35)'
        ctx!.lineWidth = 1
        ctx!.stroke()
      }

      drawBar(-gap * 0.5 - skew * 0.32)
      drawBar(gap * 0.5 - skew * 0.32)
      ctx!.restore()
    }

    function ribbonY(nx: number, lane: number, timeSec: number, h: number) {
      const center = h * 0.54
      const spread = (lane - 2.5) * (h * 0.055)
      const waveA = Math.sin(nx * Math.PI * 2.1 + timeSec * 0.55 + lane * 0.7) * (h * 0.085)
      const waveB = Math.cos(nx * Math.PI * 3.4 - timeSec * 0.35 + lane * 0.4) * (h * 0.032)
      // Pinch smoothly toward the center monolith
      const pinch = 0.45 + 0.55 * Math.abs(nx - 0.5) * 2
      return center + (spread + waveA + waveB) * pinch + pointer.y * 14 * (lane % 2 === 0 ? 1 : -1)
    }

    function drawFrame(nowMs: number) {
      if (disposed) return
      const w = canvas!.clientWidth
      const h = canvas!.clientHeight
      if (w === 0 || h === 0) return

      const t = nowMs * 0.001
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      ctx!.fillStyle = '#050505'
      ctx!.fillRect(0, 0, w, h)

      // Deep radial obsidian-crimson atmospheric wash
      const bgGlow = ctx!.createRadialGradient(w * 0.5 + pointer.x * 28, h * 0.46, 20, w * 0.5, h * 0.46, Math.max(w, h) * 0.65)
      bgGlow.addColorStop(0, 'rgba(217, 59, 43, 0.16)')
      bgGlow.addColorStop(0.45, 'rgba(110, 18, 16, 0.08)')
      bgGlow.addColorStop(1, 'rgba(5, 5, 5, 0)')
      ctx!.fillStyle = bgGlow
      ctx!.fillRect(0, 0, w, h)

      // Symmetrical sweeping crimson light-trail ribbons
      ctx!.save()
      ctx!.globalCompositeOperation = 'screen'
      for (let lane = 0; lane < 6; lane++) {
        const grad = ctx!.createLinearGradient(0, h * 0.5, w, h * 0.5)
        grad.addColorStop(0, 'rgba(217, 59, 43, 0)')
        grad.addColorStop(0.22, lane % 2 === 0 ? 'rgba(232, 93, 78, 0.42)' : 'rgba(217, 59, 43, 0.25)')
        grad.addColorStop(0.5, 'rgba(255, 130, 118, 0.58)')
        grad.addColorStop(0.78, lane % 2 === 0 ? 'rgba(232, 93, 78, 0.42)' : 'rgba(217, 59, 43, 0.25)')
        grad.addColorStop(1, 'rgba(217, 59, 43, 0)')

        ctx!.strokeStyle = grad
        ctx!.lineWidth = lane % 2 === 0 ? 1.5 : 0.9
        ctx!.beginPath()
        const steps = 48
        for (let s = 0; s <= steps; s++) {
          const nx = s / steps
          const px = nx * w
          const py = ribbonY(nx, lane, prefersReduced ? 0 : t, h)
          if (s === 0) ctx!.moveTo(px, py)
          else ctx!.lineTo(px, py)
        }
        ctx!.stroke()
      }

      // Undulating particles riding the crimson ribbons
      for (const p of particles) {
        const nx = prefersReduced ? p.t : (p.t + t * p.speed) % 1
        const px = nx * w
        const py = ribbonY(nx, p.lane, prefersReduced ? 0 : t, h) + p.offset * 0.35
        const fadeEdge = Math.sin(nx * Math.PI)
        ctx!.fillStyle = `rgba(255, 118, 108, ${p.alpha * fadeEdge})`
        ctx!.beginPath()
        ctx!.arc(px, py, p.size, 0, Math.PI * 2)
        ctx!.fill()
      }
      ctx!.restore()

      // Central brushed metallic // monolith
      const monolithScale = Math.min(1.08, Math.max(0.68, w / 1280))
      drawSlashMonolith(w * 0.5 + pointer.x * 16, h * 0.48 + pointer.y * 10, monolithScale)

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    resize()
    if (prefersReduced) {
      drawFrame(0)
    } else {
      rafId = requestAnimationFrame(drawFrame)
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  )
}

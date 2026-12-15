import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const { sin, cos, PI } = Math
function point(t, phase) {
  const a = t + phase
  return [
    245 + 62 * (sin(a) + 2 * sin(2*t - phase)),
    223 + 59 * (cos(a) - 2 * cos(2*t - phase)),
    -85 * sin(3*t)
  ]
}

function draw(ctx, phase) {
  ctx.clearRect(0, 0, 490, 450)
  // Project circular cross sections onto the plane of the canvas.
  const rings = Array.from({length: 360}, (_, i) => {
    const t = i * PI / 180
    const [x,y,z] = point(t, phase)
    const next = point(t + 0.001, phase)
    const [dx,dy,dz] = [next[0]-x, next[1]-y, next[2]-z]
    return {x,y,z, angle: Math.atan2(dy,dx), ratio: Math.abs(dz)/Math.hypot(dx,dy,dz)}
  })
  ctx.strokeStyle = '#151710'
  ctx.lineWidth = 1.65
  ctx.fillStyle = '#c0fa50'
  for (const {x,y,angle,ratio} of rings.sort((a,b)=>a.z-b.z)) {
    ctx.beginPath()
    ctx.ellipse(x,y,Math.max(1,ratio*55),55,angle,0,2*PI)
    ctx.fill()
    ctx.stroke()
  }
}

export default function Knot() {
  const canvas = useRef(null)
  const angle = useRef(0)
  const [paused,setPaused] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const ctx = canvas.current.getContext('2d')
    ctx.setTransform(1.76,0,0,1.76,59,54)
    let frame, last = 0
    function render(time) {
      if (time-last > 40) {
        angle.current += Math.min(60,time-last)*0.00015
        last = time
        draw(ctx,angle.current)
      }
      frame = requestAnimationFrame(render)
    }
    draw(ctx,angle.current)
    const observer = new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(frame)
      if (!paused && entry.isIntersecting) frame = requestAnimationFrame(render)
    })
    observer.observe(canvas.current)
    return ()=>{ observer.disconnect(); cancelAnimationFrame(frame) }
  },[paused])
  return <figure>
    <canvas width="980" height="900" ref={canvas} aria-hidden="true"/>
    <figcaption>Fig. 01 &nbsp; / &nbsp; Trefoil knot</figcaption>
    <button aria-label={paused?'Play animation':'Pause animation'} onClick={()=>setPaused(!paused)}>
      {paused?<Play size={14}/>:<Pause size={14}/>}
    </button>
  </figure>
}

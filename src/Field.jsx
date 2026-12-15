import {useRef, useEffect} from 'react'

export default function Field({mode, color, snap, pulse, paused}) {
  const ref = useRef(null)
  const start = useRef(-3000)
  useEffect(()=>{ if(pulse) start.current = performance.now() },[pulse])
  useEffect(()=>{
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w,h,frame,last=-100
    const pointer = [0,0]
    const stars = Array.from({length:1800},()=>[Math.random(), Math.random(), Math.random()])
    function resize(){
      const scale = Math.min(devicePixelRatio,2)
      w=innerWidth
      h=innerHeight
      canvas.width=w*scale
      canvas.height=h*scale
      ctx.scale(scale,scale)
      if(paused) draw(0)
    }
    function move(e){
      pointer[0]=e.clientX/w-.5
      pointer[1]=e.clientY/h-.5
    }
    function draw(now){
      ctx.clearRect(0,0,w,h)
      const t=now/6500
      const nodes=[]
      const radius=(now-start.current)*.67
      ctx.fillStyle=ctx.strokeStyle=color
      for(const [i,[a,b,c]] of stars.entries()){
        let x=a*w,y=b*h
        if(i>220){
          if(mode==='Ribbon') y=h*(.5+.25*Math.sin(a*6+t+b)+(b-.5)*.2)
          if(mode==='Grid'){x=i%50*w/49;y=Math.floor(i/50)*h/36}
          if(mode==='Network') y=h*(Math.floor(b*8)+.5+.25*Math.sin(t+a*9))/8
          if(mode==='Orbit'){
            const angle=a*6.28+t
            x=w*(.72+(.15+.14*b)*Math.cos(angle))
            y=h*(.43+(.1+.26*b)*Math.sin(angle))
          }
          if(mode==='Ambient') y=h*(b+.05*Math.sin(t+a*9))
        }
        x+=c*(pointer[0]*32+Math.sin(t+c*15)*14)
        y+=c*(pointer[1]*32+Math.cos(t+b*10)*12)
        if(snap){x=Math.round(x/16)*16;y=Math.round(y/16)*16}
        const d=Math.hypot(x-w/2,y-h/2)
        const wave=Math.max(0,1-Math.abs(d-radius)/85)
        x+=(x-w/2)*wave*.08
        y+=(y-h/2)*wave*.08
        const bright=i<Math.min(90,w/14)
        const size=(bright?1.4+c*2:.4+c*1.1)+wave*3
        ctx.globalAlpha=Math.min(1,(bright?.95:.12+c*.46)+wave)
        if(bright){
          for(const [u,v] of nodes){
            const length=Math.hypot(x-u,y-v)
            const reach=Math.min(200,w*.32)
            if(length>reach)continue
            ctx.globalAlpha=.52*(1-length/reach)
            ctx.beginPath()
            ctx.moveTo(x,y)
            ctx.lineTo(u,v)
            ctx.stroke()
          }
          nodes.push([x,y])
          ctx.globalAlpha=.09
          ctx.beginPath()
          ctx.arc(x,y,size*2.3,0,7)
          ctx.fill()
          ctx.globalAlpha=.92
        }
        ctx.fillRect(x-size/2,y-size/2,size,size)
      }
    }
    function loop(time){
      if(time-last>32){draw(time);last=time}
      frame=requestAnimationFrame(loop)
    }
    resize()
    if(!paused)loop(performance.now())
    window.addEventListener('resize',resize)
    window.addEventListener('pointermove',move)
    return ()=>{
      cancelAnimationFrame(frame)
      window.removeEventListener('resize',resize)
      window.removeEventListener('pointermove',move)
    }
  },[mode,color,snap,paused])
  return <canvas aria-hidden="true" ref={ref}/>
}

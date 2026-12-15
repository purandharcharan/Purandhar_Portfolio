const names = ['Flux', 'Solar field', 'Fold']
function draw(canvas, mode, phase, hero = false) {
  const ctx = canvas.getContext('2d')
  canvas.width = hero || canvas.id ? 1400 : 800
  canvas.height = canvas.width * (hero ? .94 : .8)
  ctx.scale(canvas.width / 1000, canvas.width / 1000)
  ctx.fillStyle = ['#e2e6ff','#ffba82','#c8e794'][mode]
  ctx.fillRect(0,0,1000,1000)
  ctx.translate(500,hero ? 420 : 400)
  const {sin,cos,PI} = Math
  if (mode === 0) {
    ctx.rotate(-.55)
    for(let i=0;i<175;i++){
      const t=i/174
      ctx.beginPath()
      ctx.ellipse(620*(t-.5),100*sin(6*t+phase),155,305+35*sin(8*t),t*PI+phase*.25,0,2*PI)
      ctx.fillStyle='hsl(231 98% '+(43+22*t+12*sin(10*t+phase))+'%)'
      ctx.fill()
      ctx.strokeStyle='#b7d4ff'
      ctx.lineWidth=1.4
      ctx.stroke()
    }
  } else if(mode === 1){
    for(let i=1;i<700;i++){
      const angle=i*(2.4+phase*.006), r=13*Math.sqrt(i)
      ctx.beginPath()
      ctx.arc(r*cos(angle),r*sin(angle),4+r/48,0,2*PI)
      ctx.fillStyle='#882707'
      ctx.fill()
    }
  } else {
    for(let i=0;i<46;i++){
      ctx.rotate(.045+phase*.03)
      ctx.strokeStyle='#154638'
      ctx.lineWidth=8
      const r=276-i*5.8
      ctx.strokeRect(-r,-r,2*r,2*r)
    }
  }
}
const hero=document.querySelector('#hero')
let phase=0
draw(hero,0,phase,true)
document.querySelector('#mix').onclick=()=>draw(hero,0,phase+=.8,true)
const modal=document.querySelector('dialog')
const slider=modal.querySelector('input')
const detail=modal.querySelector('canvas')
names.forEach((name,index)=>{
  const button=document.createElement('button')
  const preview=document.createElement('canvas')
  draw(preview,index,0)
  button.append(preview,name+' ↗')
  button.onclick=()=>{
    modal.querySelector('strong').textContent=name
    slider.value=50
    slider.oninput=()=>draw(detail,index,(slider.value-50)/16)
    slider.oninput()
    modal.showModal()
  }
  document.querySelector('.grid').append(button)
})
document.querySelector('#close').onclick=()=>modal.close()

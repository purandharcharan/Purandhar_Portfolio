export const beats=[
  {at:0,hold:.65,x:1,angle:0,color:'#f6f3ec',dark:'#101218',lines:['Product','Designer'],side:'left',label:'Sai Krishna Purandhar'},
  {at:1.85,hold:.65,x:-1,angle:1.84,color:'#cedbff',dark:'#172644',lines:['Mobile','apps'],side:'right',label:'Product design'},
  {at:3.7,hold:.65,x:1,angle:3.88,color:'#ffc59f',dark:'#392322',lines:['Web','design'],side:'left',label:'Responsive interfaces'},
  {at:5.55,hold:.65,x:-1,angle:Math.PI*2,color:'#f6f3ec',dark:'#101218',lines:['Design','systems'],side:'right',label:'Reusable components'}
]
export const duration=beats.at(-1).at+beats.at(-1).hold
export function frame(progress){
  const time=progress*duration
  const i=beats.findLastIndex(k=>time>=k.at)
  const a=beats[i],b=beats[i+1]||a
  const t=a===b?0:Math.max(0,(time-a.at-a.hold)/(b.at-a.at-a.hold))
  // Zero velocity only at the ends of the editorial holds.
  const ease=t*t*(3-2*t)
  const fade=Math.max(0,1-Math.min(t,1-t)*5.6)
  return {a,b,ease,index:i+Number(t>.5),opacity:fade*fade*(3-2*fade)}
}

import React from 'react'

function Goal({name, progress}){
  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between'}}><div className="title">{name}</div><div>{progress}%</div></div>
      <div style={{marginTop:10}} className="progress"><i style={{width: progress + '%'}}></i></div>
    </div>
  )
}

export default function Goals(){
  return (
    <div>
      <h2 style={{marginBottom:12}}>Your Goals</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:12}}>
        <Goal name="Daily Steps" progress={84} />
        <Goal name="Weekly Workouts" progress={62} />
        <Goal name="Sleep Consistency" progress={74} />
      </div>
    </div>
  )
}

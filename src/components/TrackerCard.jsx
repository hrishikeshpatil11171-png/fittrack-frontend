import React from 'react'

export default function TrackerCard({title, value, unit, hint}){
  return (
    <div className="card">
      <div className="title">{title}</div>
      <div className="value">{value} <span style={{fontSize:12,color:'#7b8d96'}}>{unit}</span></div>
      {hint && <div style={{marginTop:10,color:'#7b8d96',fontSize:13}}>{hint}</div>}
    </div>
  )
}

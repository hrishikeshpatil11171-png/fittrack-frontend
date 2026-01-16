import React, {useState} from 'react'

export default function BMICalculator(){
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [result, setResult] = useState(null)

  function calc(e){
    e.preventDefault()
    const h = parseFloat(height) / 100
    const w = parseFloat(weight)
    if(!h || !w){ setResult('Please enter valid numbers'); return }
    const bmi = (w / (h*h)).toFixed(1)
    let cat = ''
    if(bmi < 18.5) cat = 'Underweight'
    else if(bmi < 25) cat = 'Normal'
    else if(bmi < 30) cat = 'Overweight'
    else cat = 'Obese'
    setResult(`${bmi} — ${cat}`)
  }

  return (
    <div className="card">
      <div className="title">BMI Calculator</div>
      <form className="bmi-form" onSubmit={calc}>
        <label>Height (cm)</label>
        <input value={height} onChange={e=>setHeight(e.target.value)} placeholder="e.g. 178" />
        <label style={{marginTop:8}}>Weight (kg)</label>
        <input value={weight} onChange={e=>setWeight(e.target.value)} placeholder="e.g. 72" />
        <div style={{marginTop:10,display:'flex',gap:8}}>
          <button className="btn" type="submit">Calculate</button>
          <button type="button" className="btn" style={{background:'#6c757d'}} onClick={()=>{setHeight('');setWeight('');setResult(null)}}>Reset</button>
        </div>
        {result && <div style={{marginTop:12,fontWeight:700}}>{result}</div>}
      </form>
    </div>
  )
}

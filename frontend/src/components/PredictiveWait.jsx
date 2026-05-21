import React, {useState} from 'react'
import {createDishes,predictPrepTimeDP} from '../data/model'

export default function PredictiveWait(){
  const dishes = createDishes()
  const [queueDepth,setQueueDepth] = useState(1)
  const [chefs,setChefs] = useState(2)
  const [result,setResult] = useState(0)
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Predictive Wait Times</h3>
          <div className="small">Sample dishes: Butter Chicken + Biryani + Paneer</div>
        </div>
        <div className="card-actions"><span className="badge">Estimator</span></div>
      </div>

      <div className="input-group" style={{marginTop:6}}>
        <label className="small">Queue depth:
          <input type="number" value={queueDepth} onChange={e=>setQueueDepth(Number(e.target.value))} style={{width:72,marginLeft:8}}/>
        </label>
        <label className="small">Chefs:
          <input type="number" value={chefs} onChange={e=>setChefs(Number(e.target.value))} style={{width:72,marginLeft:8}}/>
        </label>
        <button className="button" onClick={()=>setResult(predictPrepTimeDP(dishes,queueDepth,chefs))}>Predict</button>
      </div>

      <div style={{marginTop:12, fontWeight:700, fontSize:18}}>{result} mins</div>
    </div>
  )
}

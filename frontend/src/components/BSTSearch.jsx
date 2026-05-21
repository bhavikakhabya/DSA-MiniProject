import React, {useState} from 'react'
import {createDishes, findDishById} from '../data/model'

export default function BSTSearch(){
  const dishes = createDishes()
  const [id,setId] = useState(101)
  const [result,setResult] = useState(null)
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>BST ID Search</h3>
          <div className="small">Lookup dish by numeric ID</div>
        </div>
        <div className="card-actions">
          <span className="badge">Demo</span>
        </div>
      </div>

      <div className="input-group" style={{marginTop:6}}>
        <input type="number" value={id} onChange={e=>setId(Number(e.target.value))} />
        <button className="button" onClick={()=>setResult(findDishById(dishes,id))}>Search</button>
      </div>

      <div className="pre" style={{marginTop:10}}>
        {result? (
          <div>
            <div style={{fontWeight:700}}>{result.name}</div>
            <div className="muted-2">Category: {result.category} • Prep: {result.basePrepTimeMin}m</div>
            <div style={{marginTop:8}}>Price: ₹{result.basePrice.toFixed(2)}</div>
          </div>
        ) : 'No result'}
      </div>
    </div>
  )
}

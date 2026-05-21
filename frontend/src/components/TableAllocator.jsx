import React, {useState} from 'react'
import {allocateTables} from '../data/model'

export default function TableAllocator(){
  const [size,setSize]=useState(10)
  const [seated,setSeated]=useState([])
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Floor Table Allocation</h3>
          <div className="small">Request seating for N people; best-fit + adjacent merges</div>
        </div>
        <div className="card-actions"><span className="badge">Floor</span></div>
      </div>

      <div className="input-group" style={{marginTop:6}}>
        <input type="number" value={size} onChange={e=>setSize(Number(e.target.value))} />
        <button className="button" onClick={()=>setSeated(allocateTables(size))}>Allocate</button>
      </div>

      <div style={{marginTop:10}}>
        {seated.length? (
          seated.map(s => <span key={s} className="chip">Table {s}</span>)
        ) : <div className="muted-2">No seating found yet</div>}
      </div>
    </div>
  )
}

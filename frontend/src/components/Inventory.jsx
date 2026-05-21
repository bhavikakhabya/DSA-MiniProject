import React, {useState} from 'react'
import {inventory,deduct,addStock} from '../data/model'

export default function Inventory(){
  const [items,setItems]=useState(inventory)
  const [name,setName]=useState('Chicken Breast')
  const [amt,setAmt]=useState(5)
  function refresh(){ setItems({...inventory}) }
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Inventory</h3>
          <div className="small">Simple stock levels with add/deduct</div>
        </div>
        <div className="card-actions"><span className="badge">Stocks</span></div>
      </div>

      <div className="input-group" style={{marginTop:6}}>
        <select value={name} onChange={e=>setName(e.target.value)}>
          {Object.keys(inventory).map(k=> <option key={k} value={k}>{k}</option>)}
        </select>
        <input type="number" value={amt} onChange={e=>setAmt(Number(e.target.value))} style={{width:80}} />
        <button className="button" onClick={()=>{deduct(name,amt); refresh();}}>Deduct</button>
        <button className="button secondary" onClick={()=>{addStock(name,amt); refresh();}} style={{marginLeft:6}}>Add</button>
      </div>

      <div style={{marginTop:10}}>
        {Object.entries(items).map(([k,v])=> (
          <div key={k} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 0',borderBottom:'1px dashed #f1f5f9'}}>
            <div>
              <div style={{fontWeight:700}}>{k}</div>
              <div className="small muted-2">Threshold: {v.threshold}</div>
            </div>
            <div>
              <div style={{textAlign:'right'}}>Qty: <span className={v.qty<=v.threshold? 'low' : ''}>{v.qty}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

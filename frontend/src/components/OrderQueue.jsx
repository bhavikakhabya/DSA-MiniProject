import React from 'react'
import {dispatchOrderSample} from '../data/model'

export default function OrderQueue(){
  const orders = dispatchOrderSample()
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Kitchen Dispatch Queue</h3>
          <div className="small">Priority: VIP first, then time</div>
        </div>
        <div className="card-actions"><span className="badge">Queue</span></div>
      </div>

      <ol className="list-reset">
        {orders.map(o=> (
          <li key={o.id}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div style={{fontWeight:700}}>{`Ticket #${o.id}`}</div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                {o.isVIP && <span className="badge vip">VIP</span>}
                <div className="muted-2">{new Date(o.timeSec*1000).toLocaleTimeString()}</div>
              </div>
            </div>
            <div style={{marginTop:8}}>
              {o.items && o.items.length ? o.items.map((it,idx) => (
                <span key={idx} className="chip">{typeof it === 'object' ? it.name : it}</span>
              )) : <span className="muted-2">No items</span>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

import React from 'react'
import BSTSearch from './components/BSTSearch'
import OrderQueue from './components/OrderQueue'
import PredictiveWait from './components/PredictiveWait'
import TableAllocator from './components/TableAllocator'
import Inventory from './components/Inventory'
import ThemeToggle from './components/ThemeToggle'
import './styles.css'

export default function App(){
  return (
    <div className="root">
      <div className="container">
        <header className="site-header">
          <div className="brand">
            <div className="logo">SR</div>
            <div>
              <h1>SMART RESTAURANT</h1>
              <div className="muted">DSA-powered demo of core systems</div>
            </div>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <ThemeToggle />
            <button className="button">Sign In</button>
            <button className="button secondary">Docs</button>
          </div>
        </header>

        <div className="grid">
          <BSTSearch />
          <OrderQueue />
          <PredictiveWait />
          <TableAllocator />
          <Inventory />
        </div>

        <div className="footer">Demo UI • Small local frontend mirroring `main.cpp` logic</div>
      </div>
    </div>
  )
}

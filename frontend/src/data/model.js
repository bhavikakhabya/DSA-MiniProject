
export function createDishes(){
  const d1 = {id:101,name:"Butter Chicken Masala",basePrice:420.00,category:"Curries",basePrepTimeMin:12,complexityFactor:1.25}
  const d2 = {id:102,name:"Hyderabadi Chicken Biryani",basePrice:380.00,category:"Biryani",basePrepTimeMin:15,complexityFactor:1.30}
  const d3 = {id:103,name:"Paneer Butter Masala",basePrice:350.00,category:"Curries",basePrepTimeMin:10,complexityFactor:1.15}
  return [d1,d2,d3]
}

// Simple BST by id (array-based for demo)
export function findDishById(list,id){
  return list.find(d=>d.id===id) || null
}

// Priority queue behaviour for orders
export function dispatchOrderSample(){
  const [d1, d2, d3] = createDishes()
  const orders = [
    {id:1001,tableId:3,items:[d2],isVIP:false,timeSec:12000,bill:380.00},
    {id:1002,tableId:5,items:[d2],isVIP:false,timeSec:12005,bill:380.00},
    {id:1003,tableId:1,items:[d2],isVIP:true,timeSec:12010,bill:380.00}
  ]
  orders.sort((a,b)=> (a.isVIP!==b.isVIP)? (a.isVIP? -1:1) : a.timeSec - b.timeSec)
  return orders
}

export function predictPrepTimeDP(dishes, queueDepth, chefs){
  if(!dishes || dishes.length===0) return 0
  let dp = 0
  const efficiency = chefs>0 ? (1.0 + (chefs-1)*0.25) : 0.5
  for(let i=0;i<dishes.length;i++){
    const congestion = 1.0 + (queueDepth * 0.08)
    const step = dishes[i].basePrepTimeMin * dishes[i].complexityFactor * congestion
    dp += step/efficiency
  }
  return Number(dp.toFixed(2))
}

// Table allocator (simple greedy merge)
export function allocateTables(size){
  const tables = {
    1:{id:1,capacity:2,occupied:false,adj:[2,3]},2:{id:2,capacity:2,occupied:false,adj:[1,4]},
    3:{id:3,capacity:4,occupied:false,adj:[1,4,5]},4:{id:4,capacity:4,occupied:false,adj:[2,3,6]},
    5:{id:5,capacity:6,occupied:false,adj:[3,6]},6:{id:6,capacity:8,occupied:false,adj:[4,5]}
  }
  // try single best-fit
  let bestId=-1,minWaste=999
  for(const k in tables){
    const t = tables[k]
    if(!t.occupied && t.capacity>=size && (t.capacity-size)<minWaste){minWaste=t.capacity-size;bestId=t.id}
  }
  if(bestId!==-1){tables[bestId].occupied=true; return [bestId]}
  // simple merge BFS
  for(const start in tables){
    if(tables[start].occupied) continue
    let cap = tables[start].capacity
    const merged=[Number(start)]
    const q=[Number(start)]; const visited=new Set([Number(start)])
    while(q.length && cap<size){
      const cur=q.shift()
      for(const a of tables[cur].adj){
        if(!visited.has(a) && !tables[a].occupied){visited.add(a);merged.push(a);cap+=tables[a].capacity; if(cap>=size) return merged; q.push(a)}
      }
    }
  }
  return []
}

export function getSurgePrice(basePrice,queueDepth,waitTime){
  const surge = 1.0 + (queueDepth>4 ? (queueDepth-4)*0.05 : 0.0) + (waitTime>20.0?0.10:0.0)
  return Number((basePrice*Math.min(1.40,surge)).toFixed(2))
}

export const inventory = {
  "Chicken Breast":{qty:80,threshold:15},"Basmati Rice":{qty:100,threshold:20},"Paneer Cubes":{qty:70,threshold:15}
}
export function deduct(name,amount){ if(inventory[name]) inventory[name].qty=Math.max(0, inventory[name].qty-amount) }
export function addStock(name,amount){ if(inventory[name]) inventory[name].qty+=amount }

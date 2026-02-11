
import React,{useState,useEffect} from 'react';

const today=()=>new Date().toISOString().slice(0,10);
const load=(k,d)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d));
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));

export default function App(){
 const [tasks,setTasks]=useState(load('tasks',[]));
 const [date,setDate]=useState(today());
 const [group,setGroup]=useState("none");

 const [text,setText]=useState("");
 const [loc,setLoc]=useState("");
 const [type,setType]=useState("General");

 useEffect(()=>save('tasks',tasks),[tasks]);

 const add=()=>{
  if(!text) return;
  setTasks([...tasks,{id:Date.now(),text,loc,type,date,done:false}]);
  setText("");setLoc("");
 };

 const todays=tasks.filter(t=>t.date===date);
 const done=todays.filter(t=>t.done).length;
 const pct=todays.length?Math.round(done/todays.length*100):0;

 const grouped=todays.reduce((a,t)=>{
   const key=group==="location"?t.loc:group==="type"?t.type:"All";
   if(!a[key]) a[key]=[];
   a[key].push(t);
   return a;
 },{});

 return (
 <div style={{padding:25,fontFamily:'system-ui'}}>
   <h2>Task Clubber</h2>
   <div>{done}/{todays.length} complete ({pct}%)</div>

   <div style={{marginTop:10}}>
     <input type="date" value={date} onChange={e=>setDate(e.target.value)}/>
     <select onChange={e=>setGroup(e.target.value)}>
       <option value="none">No Group</option>
       <option value="location">By Location</option>
       <option value="type">By Type</option>
     </select>
   </div>

   <div style={{marginTop:10,display:'flex',gap:6}}>
     <input placeholder="Task" value={text} onChange={e=>setText(e.target.value)}/>
     <input placeholder="Location" value={loc} onChange={e=>setLoc(e.target.value)}/>
     <input placeholder="Type" value={type} onChange={e=>setType(e.target.value)}/>
     <button onClick={add}>Add</button>
   </div>

   {Object.entries(grouped).map(([g,list])=>(
     <div key={g}>
       {group!=="none" && <h4>{g}</h4>}
       <ul>
        {list.map(t=>(
         <li key={t.id}>
           <input type="checkbox"
            checked={t.done}
            onChange={()=>setTasks(tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}
           />
           {t.text} — {t.loc} — {t.type}
         </li>
        ))}
       </ul>
     </div>
   ))}
 </div>
 )
}

import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import axios from 'axios';
import './style.css';
const API='http://localhost:8000/';
const empty={"type": "", "title": "", "category": "", "amount": "0", "transaction_date": "", "notes": ""};
function App(){
 const [items,setItems]=useState([]),[form,setForm]=useState(empty),[editing,setEditing]=useState(null),[error,setError]=useState('');
 const load=async()=>{try{const r=await axios.get(API);setItems(r.data);setError('')}catch{setError('Cannot reach PHP API. Start the backend on port 8000.')}};
 useEffect(()=>{load()},[]);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const save=async e=>{e.preventDefault();try{if(editing) await axios.put(API+'?id='+editing,form);else await axios.post(API,form);setForm(empty);setEditing(null);load()}catch(err){setError(err.response?.data?.error||'Save failed. Check the API and required fields.')}};
 const edit=item=>{setEditing(item.id);const v={...empty};Object.keys(empty).forEach(k=>v[k]=item[k]??'');setForm(v);window.scrollTo({top:0,behavior:'smooth'})};
 const remove=async id=>{if(confirm('Delete this record?')){try{await axios.delete(API+'?id='+id);load()}catch{setError('Delete failed')}}};
 const total=items.reduce((s,x)=>s+Number(x.amount??x.price??0),0);
 return <main className="shell"><header><div><span className="eyebrow">PHP + REACT · MYSQL</span><h1>Expense Tracker Pro</h1><p>Track income and expenses, categories, and monthly spending.</p></div><div className="total"><small>Records value</small><strong>₹{total.toLocaleString()}</strong><small>{items.length} records</small></div></header>
 {error&&<div className="alert">{error}</div>}
 <section className="panel"><h2>{editing?'Edit record':'Add a record'}</h2><form onSubmit={save} className="form-grid"><label>Type<select name="type" value={form.type} onChange={change}> <option value="expense">Expense</option><option value="income">Income</option> </select></label><label>Title<input name="title" type="text" value={form.title} onChange={change} placeholder="Title"/></label><label>Category<input name="category" type="text" value={form.category} onChange={change} placeholder="Category"/></label><label>Amount<input name="amount" type="number" value={form.amount} onChange={change} placeholder="Amount"/></label><label>Transaction Date<input name="transaction_date" type="date" value={form.transaction_date} onChange={change} placeholder="Transaction Date"/></label><label>Notes<input name="notes" type="text" value={form.notes} onChange={change} placeholder="Notes"/></label><div className="actions"><button>{editing?'Update record':'Create record'}</button>{editing&&<button type="button" className="secondary" onClick={()=>{setEditing(null);setForm(empty)}}>Cancel</button>}</div></form></section>
 <section className="panel"><div className="section-head"><div><h2>Records</h2><p>Manage your data from one place.</p></div><button className="secondary" onClick={load}>Refresh</button></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>Type</th><th>Title</th><th>Category</th><th>Amount</th><th>Transaction Date</th><th>Notes</th><th>Actions</th></tr></thead><tbody>{items.map(item=><tr key={item.id}><td>#{item.id}</td><td>{item.type}</td><td>{item.title}</td><td>{item.category}</td><td>{item.amount}</td><td>{item.transaction_date}</td><td>{item.notes}</td><td className="row-actions"><button className="small secondary" onClick={()=>edit(item)}>Edit</button><button className="small danger" onClick={()=>remove(item.id)}>Delete</button></td></tr>)}</tbody></table>{items.length===0&&<p className="empty">No records yet. Add your first record above.</p>}</div></section><footer>Built with React, PHP REST APIs and MySQL · Portfolio project</footer></main>
}
createRoot(document.getElementById('root')).render(<App/>);

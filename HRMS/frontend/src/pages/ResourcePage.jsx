import { useEffect, useState } from 'react';
import api from '../api';
export default function ResourcePage({title,endpoint,fields,canCreate=true}) {
 const [items,setItems]=useState([]); const [form,setForm]=useState({}); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
 const load=()=>api.get(endpoint).then(r=>setItems(r.data)).catch(e=>setError(e.response?.data?.message||'Unable to load records'));
 useEffect(()=>{load()},[endpoint]);
 async function create(e){e.preventDefault();setBusy(true);setError('');try{await api.post(endpoint,form);setForm({});await load()}catch(e){setError(e.response?.data?.message||'Unable to save record')}finally{setBusy(false)}}
 async function remove(id){if(!confirm('Delete this record?'))return;try{await api.delete(`${endpoint}/${id}`);load()}catch(e){setError(e.response?.data?.message||'Unable to delete')}}
 const label=(key)=>key.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase());
 return <><div className="page-heading"><div><p className="eyebrow">HRMS MODULE</p><h1>{title}</h1><p className="muted">Manage {title.toLowerCase()} records.</p></div></div>{error&&<p className="error">{error}</p>}{canCreate&&<form className="panel form-grid" onSubmit={create}><h2 className="span-all">Add {title.slice(0,-1)}</h2>{fields.map(f=><label key={f}>{label(f)}<input value={form[f]||''} onChange={e=>setForm({...form,[f]:e.target.value})} required={['name','employeeId','email'].includes(f)} type={f.toLowerCase().includes('date')?'date':f.toLowerCase().includes('salary')?'number':'text'}/></label>)}<button className="primary" disabled={busy}>Save record</button></form>}<div className="panel"><h2>Records <span className="count">{items.length}</span></h2>{items.length===0?<p className="muted">No records yet.</p>:<div className="table-wrap"><table><thead><tr>{fields.map(f=><th key={f}>{label(f)}</th>)}<th>Actions</th></tr></thead><tbody>{items.map((item)=><tr key={item._id}>{fields.map(f=><td key={f}>{typeof item[f]==='object'?(item[f]?.name||item[f]?._id||'—'):(item[f]??'—')}</td>)}<td><button className="text-button" onClick={()=>remove(item._id)}>Delete</button></td></tr>)}</tbody></table></div>}</div></>;
}

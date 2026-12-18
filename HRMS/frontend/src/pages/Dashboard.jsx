import { useEffect, useState } from 'react';
import api from '../api';
export default function Dashboard(){
 const [data,setData]=useState(null); const [error,setError]=useState('');
 useEffect(()=>{api.get('/dashboard').then(r=>setData(r.data)).catch(e=>setError(e.response?.data?.message||'Could not load dashboard'))},[]);
 return <><div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1><p className="muted">Your workforce at a glance.</p></div></div>{error&&<p className="error">{error}</p>}<div className="stats">{[['Active employees',data?.employees],['Departments',data?.departments],['Attendance records this month',data?.attendanceRecordsThisMonth],['Pending leave requests',data?.pendingLeaves],['Monthly payroll',data?`₹${data.monthlyPayroll.toLocaleString('en-IN')}`:'—']].map(([label,value])=><article className="stat-card" key={label}><p>{label}</p><strong>{value??'—'}</strong></article>)}</div><div className="panel"><h2>Getting started</h2><p>Set up departments, add employee records, then use attendance and leave workflows. Payroll summaries update when payroll records are entered.</p></div></>;
}

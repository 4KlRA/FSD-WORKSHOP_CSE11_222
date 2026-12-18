import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const links = [
    ['Dashboard','/',['admin','manager']],
    ['Employees','/employees',['admin','manager']],
    ['Departments','/departments',['admin','manager']],
    ['Attendance','/attendance',['admin','manager','employee']],
    ['Leave','/leaves',['admin','manager','employee']],
    ['Payroll','/payroll',['admin','employee']]
  ];
  return <div className="app-shell"><aside className="sidebar"><div className="brand">HR<span>MS</span></div><p className="muted">WORKFORCE MANAGEMENT</p><nav>{links.filter(x=>x[2].includes(user.role)).map(x=><NavLink key={x[1]} to={x[1]}>{x[0]}</NavLink>)}</nav><div className="side-user"><b>{user.name}</b><small>{user.role}</small><button className="secondary full" onClick={()=>{logout();navigate('/login')}}>Sign out</button></div></aside><main className="main"><header className="topbar"><span>Human Resource Management</span><span className="role-pill">{user.role}</span></header><section className="content"><Outlet /></section></main></div>;
}

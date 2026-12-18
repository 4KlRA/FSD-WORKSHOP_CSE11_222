import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ResourcePage from './pages/ResourcePage';
import Attendance from './pages/Attendance';
import Leaves from './pages/Leaves';
import Payroll from './pages/Payroll';
export default function App(){
 const {user}=useAuth();
 return <Routes><Route path="/login" element={user?<Navigate to="/" replace/>:<Login/>}/><Route element={<ProtectedRoute/>}><Route element={<Layout/>}>
 <Route index element={user?.role==='employee'?<Navigate to="/attendance"/>:<Dashboard/>}/>
 <Route path="employees" element={<ProtectedRoute roles={['admin','manager']}/>}><Route index element={<ResourcePage title="Employees" endpoint="/employees" fields={['employeeId','name','email','phone','designation','salary']}/>} /></Route>
 <Route path="departments" element={<ProtectedRoute roles={['admin','manager']}/>}><Route index element={<ResourcePage title="Departments" endpoint="/departments" fields={['name','description']}/>} /></Route>
 <Route path="attendance" element={<Attendance/>}/><Route path="leaves" element={<Leaves/>}/><Route path="payroll" element={<ProtectedRoute roles={['admin','employee']}/>}><Route index element={<Payroll/>}/></Route>
 </Route></Route><Route path="*" element={<Navigate to={user?'/':'/login'} replace/>}/></Routes>;
}

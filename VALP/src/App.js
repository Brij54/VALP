import Page2 from "./components/Pages/Page2";
import Login from "./components/Login/Login";
import Registration from "./components/Registration/Registration";
import './App.css';
import { Route, Routes } from 'react-router-dom';
// import Edit from './components/Edit/Edit';
import Page1 from "./components/Pages/Page1";
import AdminDashboard from "./components/Pages/AdminDashboard";
import GenerateCertificatePage from "./components/Pages/GenerateCertificatePage";
import ViewStudentsPage from "./components/Pages/ViewStudentsPage";
import BatchCourseConfigPage from "./components/Pages/BatchCourseConfigPage";



function App() {
  return (
    <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/admin/generate-certificate" element={<GenerateCertificatePage />} />
    <Route path="/admin/students" element={<ViewStudentsPage />} />
    <Route path="/admin/batch-config" element={<BatchCourseConfigPage />} />
    {/* <Route path='/edit' element={<Edit/>}/> */}
    <Route path="/page1"element={<Page1/>}/>
    <Route path='/registration' element={<Registration />}/>
    <Route path='/login' element={<Login />}/>
    <Route path='/page2' element={<Page2 />}/>
  </Routes>
  );
}

export default App;

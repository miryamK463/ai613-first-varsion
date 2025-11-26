import { Routes, Route, Link } from "react-router-dom";
import InquiriesList from "./App/featuers/Inquiries/InquiriesList";
import AddInquiries from "./App/featuers/Inquiries/AddInquiries";
import InquiriesDetails from "./App/featuers/Inquiries/InquiriesDetails";
import UpdateInquiries from "./App/featuers/Inquiries/UpdateInquiries";
import './App.css';

  function App() {
  return (
    <>
      <h1>ניהול פניות</h1>
      <header>
        <nav>
          <Link to="/inquiry-list" className="link">רשימת פניות</Link>
          <Link to="/add-inquiry" className="link">הוספת פנייה</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/inquiry-list" element={<InquiriesList/>} />
        <Route path="/add-inquiry" element={<AddInquiries/>} />
        <Route path="/inquiry-details" element={<InquiriesDetails />} />
        <Route path="/update-inquiry" element={<UpdateInquiries />} />

      </Routes>
    </>
  );
}
export default App;

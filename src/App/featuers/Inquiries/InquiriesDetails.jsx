import { useSelector, useDispatch } from "react-redux";
import { updateStatus, setCurrentInquiry } from "./inquiriesSlice";
import { useNavigate } from "react-router-dom";

export const InquiriesDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inquiry = useSelector((state) => state.inquiries.currentInquiry);

  if (!inquiry) return <p>אין נתונים להצגה</p>;

  const handleSendResponse = () => {
    alert("התגובה נשלחה");
  };

  const handleCloseInquiry = () => {
    // 1. עדכון סטטוס ב-Redux
    dispatch(updateStatus({ id: inquiry.id, status: "closed" }));
    dispatch(setCurrentInquiry({ ...inquiry, status: "closed" }));
    
    // 2. חזרה לדף כל הפניות
    navigate("/inquiries"); // החליפי לנתיב האמיתי של דף הפניות שלך
  };

  const handleCreateTask = () => {
    alert("המשימה נרשמה בהצלחה");
  };

  return (
    <div className="inquiry-details">
      <h2>פרטי הפנייה</h2>

      <p><strong>שם:</strong> {inquiry.name}</p>
      <p><strong>אימייל:</strong> {inquiry.email}</p>
      <p><strong>נושא:</strong> {inquiry.subject}</p>
      <p><strong>הודעה:</strong> {inquiry.message}</p>
      <p><strong>סטטוס:</strong> {inquiry.status}</p>
      <p><strong>נוצר בתאריך:</strong> {inquiry.createdAt}</p>

      <div className="details-images">
        {inquiry.attachments &&
          inquiry.attachments.map((a, i) => (
            <img key={i} src={a.url} alt={`attachment ${i}`} />
          ))}
      </div>

      <div className="inquiry-buttons" style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button onClick={handleSendResponse}>שלח תגובה</button>
        <button onClick={handleCloseInquiry}>סגור פניה</button>
        <button onClick={handleCreateTask}>צור משימה</button>
      </div>
    </div>
  );
};
export default InquiriesDetails;
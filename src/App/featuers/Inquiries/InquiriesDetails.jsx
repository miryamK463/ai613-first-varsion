import { useSelector, useDispatch } from "react-redux";
import { updateStatus, setCurrentInquiry } from "./inquiriesSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const InquiriesDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inquiry = useSelector((state) => state.inquiries.currentInquiry);

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailBody, setEmailBody] = useState("");

  if (!inquiry) return <p>אין נתונים להצגה</p>;

  const handleSendResponse = () => {
    setShowEmailModal(true);
  };

  const handleSendEmail = () => {
    console.log("Email sent:", emailBody); // כאן בעתיד החיבור לשרת
    setShowEmailModal(false);
    setEmailBody("");
  };

  const handleCloseInquiry = () => {
    dispatch(updateStatus({ id: inquiry.id, status: "closed" }));
    dispatch(setCurrentInquiry({ ...inquiry, status: "closed" }));
    navigate("/inquiries");
  };

  const handleCreateTask = () => {
    alert("המשימה נרשמה בהצלחה");
  };

  return (
    <>
      {/* ====== פרטי הפנייה ====== */}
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

        <div
          className="inquiry-buttons"
          style={{ marginTop: "20px", display: "flex", gap: "10px" }}
        >
          <button onClick={handleSendResponse}>שלח תגובה</button>
          <button onClick={handleCloseInquiry}>סגור פניה</button>
          <button onClick={handleCreateTask}>צור משימה</button>
        </div>
      </div>

      {/* ====== כאן המייל – מחוץ לטופס! ====== */}
      {showEmailModal && (
        <div className="email-modal">
          <div className="email-modal-content">
            <h3>שליחת מייל</h3>

            <textarea
              style={{ width: "100%", height: "130px" }}
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              placeholder="הקלד את תוכן המייל..."
            />

            <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
              <button onClick={handleSendEmail}>שלח</button>
              <button
                onClick={() => setShowEmailModal(false)}
                className="secondary"
              >
                בטל
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InquiriesDetails;

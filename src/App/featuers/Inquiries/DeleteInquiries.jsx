import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeInquiry } from "./inquiriesSlice";

const DeleteInquiries = () => {
  const currentInquiry = useSelector(state => state.inquiries.currentInquiry);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDelete = () => {
    dispatch(removeInquiry(currentInquiry.id));
    navigate("/inquiry-list");
  };

  if (!currentInquiry) return <p>אין פנייה למחיקה</p>;

  return (
    <div>
      <h2>מחיקת פנייה</h2>
      <p>האם את בטוחה שברצונך למחוק את הפנייה?</p>

      <p><strong>{currentInquiry.subject}</strong></p>

      <button onClick={handleDelete}>מחק</button>
    </div>
  );
};

export default DeleteInquiries;

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeInquiry, setCurrentInquiry } from "./inquiriesSlice";

export const InquiriesCard = ({ e }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { name, email, subject, message, status, createdAt, screenShots, id } = e;

  const goToDetails = () => {
    dispatch(setCurrentInquiry(e));
    navigate("/inquiry-details");
  };

  const Delete = () => {
    dispatch(removeInquiry(id)); // שולח את ה-ID ל־Redux
  };

  const update = () => {
    dispatch(setCurrentInquiry(e)); // שולח את ה-ID ל־Redux
      navigate("/update-inquiry");

  };


  return (
    <div className="inquiries">
      <p>{name}</p>
      <p>{email}</p>
      <p>{subject}</p>
      <p>{message}</p>
      <p>{status}</p>
      <p>{createdAt}</p>

 

      <button onClick={goToDetails}>לפרטים</button>
      <button type="button" onClick={Delete}>מחיקת פניה</button>
      <button type="button" onClick={update}>עריכת פניה</button>
    </div>
  );
};
export default InquiriesCard;
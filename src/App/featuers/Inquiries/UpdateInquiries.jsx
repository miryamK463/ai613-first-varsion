import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateInquiry, setCurrentInquiry } from "./inquiriesSlice";

const UpdateInquiries = () => {
  const currentInquiry = useSelector(state => state.inquiries.currentInquiry);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(currentInquiry?.name || "");
  const [email, setEmail] = useState(currentInquiry?.email || "");
  const [subject, setSubject] = useState(currentInquiry?.subject || "");
  const [message, setMessage] = useState(currentInquiry?.message || "");
  const [attachments, setAttachments] = useState(currentInquiry?.attachments || []);

  const handleFiles = (files) => {
    const arr = Array.from(files).map(f => ({ url: URL.createObjectURL(f), file: f }));
    setAttachments(arr);
  };

  const update = () => {
    const updated = {
      ...currentInquiry,
      name,
      email,
      subject,
      message,
      attachments
    };
    dispatch(updateInquiry(updated));
    navigate("/inquiry-list");
  };

  return (
    <div>
      <h2>עריכת פנייה</h2>
      <form>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} /><br />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br />
        <input type="text" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} /><br />
        <textarea placeholder="Message" value={message} onChange={e => setMessage(e.target.value)}></textarea><br />

        <input type="file" accept="image/*" multiple onChange={e => handleFiles(e.target.files)} /><br />
        <div>
          {attachments.map((a, i) => <img key={i} src={a.url} width="120" alt={`attachment ${i}`} />)}
        </div>

        <button type="button" onClick={update}>Update Inquiry</button>
      </form>
    </div>
  );
};

export default UpdateInquiries;
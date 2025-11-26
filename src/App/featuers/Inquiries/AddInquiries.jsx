import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addInquiry } from "./inquiriesSlice";

const AddInquiries = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState([]);

  const handleFiles = (files) => {
    const arr = Array.from(files).map(f => ({ url: URL.createObjectURL(f), file: f }));
    setAttachments(arr);
  };

  const add = () => {
    const newInquiry = {
      name,
      email,
      subject,
      message,
      attachments,
      status: 'open',
      createdAt: new Date().toISOString()
    };

    dispatch(addInquiry(newInquiry));
    navigate('/inquiry-list');
  };

  return (
    <div>
      <h2>הוספת פנייה חדשה</h2>
      <form>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} /><br />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br />
        <input type="text" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} /><br />
        <textarea placeholder="Message" value={message} onChange={e => setMessage(e.target.value)}></textarea><br />

        <input type="file" accept="image/*" multiple onChange={(e) => handleFiles(e.target.files)} /><br />
        <div>
          {attachments.map((a, i) => <img key={i} src={a.url} width="120" alt={`attachment ${i}`} />)}
        </div>

        <button type="button" onClick={add}>Add Inquiry</button>
      </form>
    </div>
  );
};

export default AddInquiries;
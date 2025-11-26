// InquiriesList.jsx
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCurrentInquiry } from "./inquiriesSlice";


/**
 * רשימת פניות משודרגת עם סינון
 * מציגה: נושא + "לפני כמה זמן" + כפתור לפרטים
 * כפתור "סנן" מבצע את הסינון לפי השדות למטה
 */

const timeAgo = (isoDate) => {
  if (!isoDate) return "";
  const then = new Date(isoDate);
  const diff = Date.now() - then.getTime(); // ms
  const sec = Math.floor(diff / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (day >= 365) {
    const years = Math.floor(day / 365);
    return `לפני ${years} ${years === 1 ? "שנה" : "שנים"}`;
  }
  if (day >= 30) {
    const months = Math.floor(day / 30);
    return `לפני ${months} ${months === 1 ? "חודש" : "חודשים"}`;
  }
  if (day > 0) return `לפני ${day} ${day === 1 ? "יום" : "ימים"}`;
  if (hr > 0) return `לפני ${hr} ${hr === 1 ? "שעה" : "שעות"}`;
  if (min > 0) return `לפני ${min} ${min === 1 ? "דקה" : "דקות"}`;
  return `לפני מספר שניות`;
};

const CompactItem = ({ inquiry, onDetails }) => {
  return (
    <div className="inquiry-compact">
      <div className="inquiry-compact-main">
        <div className="inquiry-subject">{inquiry.subject}</div>
        <div className="inquiry-time">{timeAgo(inquiry.createdAt)}</div>
      </div>
      <div className="inquiry-actions">
        <button onClick={() => onDetails(inquiry)}>לפרטים</button>
      </div>
    </div>
  );
};

const InquiriesList = () => {
  const inquiries = useSelector((state) => state.inquiries.inquiries || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // שדות סינון
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchText, setSearchText] = useState("");
  const [notHandledOnly, setNotHandledOnly] = useState(false);

  // תוצאת סינון שמוצגת (מתעדכנת בלחיצה על כפתור סנן)
  const [displayList, setDisplayList] = useState(inquiries);

  // מאפס להצגה ראשונית כאשר המערך משתנה (שומר לוגיקה קיימת)
  // הערה: לא טריגר אוטומטי של סינון — משתמש לוחץ "סנן"
  useState(() => {
    setDisplayList(inquiries);
  });

  const applyFilter = () => {
    let res = [...inquiries];

    // סינון לפי "לא טופלו" = status === 'open'
    if (notHandledOnly) {
      res = res.filter((i) => i.status === "open");
    }

    // סינון טקסטי (מחפש בשם/נושא/הודעה)
    if (searchText && searchText.trim() !== "") {
      const q = searchText.trim().toLowerCase();
      res = res.filter((i) => {
        return (
          (i.subject && i.subject.toLowerCase().includes(q)) ||
          (i.message && i.message.toLowerCase().includes(q)) ||
          (i.name && i.name.toLowerCase().includes(q))
        );
      });
    }

    // סינון מתאריך / עד תאריך
    if (fromDate) {
      const from = new Date(fromDate);
      res = res.filter((i) => new Date(i.createdAt) >= from);
    }
    if (toDate) {
      // נעשה לכלול את כל היום (עד 23:59:59)
      const to = new Date(toDate);
      to.setHours(23, 59, 59, 999);
      res = res.filter((i) => new Date(i.createdAt) <= to);
    }

    // ממיין לפי תאריך יורד (הכי חדש ראשון)
    res.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setDisplayList(res);
  };

  const resetFilters = () => {
    setFromDate("");
    setToDate("");
    setSearchText("");
    setNotHandledOnly(false);
    setDisplayList(inquiries);
  };

  const goToDetails = (inquiry) => {
    dispatch(setCurrentInquiry(inquiry));
    navigate("/inquiry-details");
  };

  return (
    <div>
      <h2>רשימת פניות</h2>

      <div className="filters-card">
        <div className="filters-row">
          <label>מתאריך</label>
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <label>עד תאריך</label>
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </div>

        <div className="filters-row">
          <input
            type="text"
            placeholder="טקסט לחיפוש (שם, נושא או הודעה)"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <div className="filters-row small">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={notHandledOnly}
              onChange={(e) => setNotHandledOnly(e.target.checked)}
            />{" "}
            לא טופלו בלבד
          </label>

          <div className="filter-buttons">
            <button onClick={applyFilter}>סנן</button>
            <button onClick={resetFilters} className="secondary">איפוס</button>
          </div>
        </div>
      </div>

      <div className="results-header">
        <div>{displayList.length} תוצאות</div>
      </div>

      <div className="inquiries-list">
        {displayList.length === 0 ? (
          <p>לא נמצאו פניות לפי הסינון</p>
        ) : (
          displayList.map((inq) => (
            <CompactItem key={inq.id} inquiry={inq} onDetails={goToDetails} />
          ))
        )}
      </div>
    </div>
  );
};

export default InquiriesList;

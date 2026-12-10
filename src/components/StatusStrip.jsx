
import { useEffect, useState } from "react";
import { BUSINESS } from "../data";

export default function StatusStrip() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }, 30000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="status-strip">
      <div className="status-top">
        <span className="status-dot">
          <span className="live-dot"></span>
          OPEN NOW
        </span>
        <span className="status-time">{time}</span>
      </div>

      <div className="status-bottom">
        <span className="status-location">
          Kurunegala · Available 24/7
        </span>

        <a
          href={`tel:${BUSINESS.displayPhone.replace(/\s/g, "")}`}
          className="status-phone"
        >
          <span>Call us</span>
          {BUSINESS.displayPhone}
          <span className="phone-arrow">↗</span>
        </a>
      </div>
    </div>
  );
}

import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-content">
      <h2>Biz bilan bog'lanish</h2>
      <p>Savollaringiz yoki takliflaringiz bo'lsa, xabar qoldiring:</p>

      {submitted ? (
        <div className="success-msg">Xabaringiz yuborildi! </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" placeholder="Ismingiz" required className="form-input" />
          <input type="email" placeholder="Email manzilingiz" required className="form-input" />
          <textarea placeholder="Xabaringiz..." rows="5" required className="form-input"></textarea>
          <button type="submit" className="submit-btn">Yuborish</button>
        </form>
      )}
    </div>
  );
}
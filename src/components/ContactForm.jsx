import { useState, useRef, forwardRef } from 'react';

const MY_EMAIL = 'buguina689@gmail.com'; // TODO: replace

const CustomInput = forwardRef((props, ref) => <input ref={ref} {...props} />);

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '', inquiryType: 'Internship', message: '',
    wantsResume: false, contactMethod: 'Email'
  });
  const nameInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, inquiryType, message, wantsResume, contactMethod } = formData;
    const body = `${message}\n\nFrom: ${name}\nPreferred reply: ${contactMethod}` +
      (wantsResume ? '\nPlease send me your resume (PDF).' : '');
    window.location.href =
      `mailto:${MY_EMAIL}?subject=${encodeURIComponent(inquiryType)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="contact">
      <h3>Connect with me (Makati / hybrid)</h3>
      <button type="button" onClick={() => nameInputRef.current.focus()}>Focus name input</button>

      <CustomInput ref={nameInputRef} name="name" aria-label="Name" placeholder="Your name"
        value={formData.name} onChange={handleChange} required />

      <label>Purpose:{' '}
        <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
          <option value="Internship">OJT / Internship opportunity</option>
          <option value="Collab">APC hackathon / org collab</option>
          <option value="Freelance">Freelance web project</option>
        </select>
      </label>

      <div>Preferred reply:
        {['Email', 'LinkedIn'].map((method) => (
          <label key={method} style={{ marginLeft: '10px' }}>
            <input type="radio" name="contactMethod" value={method}
              checked={formData.contactMethod === method} onChange={handleChange} /> {method}
          </label>
        ))}
      </div>

      <textarea name="message" rows="4" aria-label="Message" placeholder="Write your message here..."
        value={formData.message} onChange={handleChange} required />

      <label>
        <input type="checkbox" name="wantsResume" checked={formData.wantsResume} onChange={handleChange} />
        {' '}Ask for my resume (PDF)
      </label>

      <button type="submit">Open email draft</button>
    </form>
  );
};

export default ContactForm;

import { useState } from 'react';

const Guestbook = () => {
  const [entry, setEntry] = useState({ name: '', comment: '' });
  const [entries, setEntries] = useState([]); // not saved: clears when you leave

  const handleChange = (e) => setEntry({ ...entry, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setEntries([...entries, { ...entry, id: Date.now() }]);
    setEntry({ name: '', comment: '' });
  };

  return (
    <>
      <h1>Guestbook</h1>
      <form onSubmit={handleSubmit} className="contact">
        <input name="name" aria-label="Name" placeholder="Your name"
          value={entry.name} onChange={handleChange} required />
        <textarea name="comment" rows="3" aria-label="Comment" placeholder="Leave a comment"
          value={entry.comment} onChange={handleChange} required />
        <button type="submit">Post comment</button>
      </form>
      {entries.map((item) => (
        <p key={item.id} style={{ marginTop: '1rem' }}>
          <strong>{item.name}:</strong> {item.comment}
        </p>
      ))}
    </>
  );
};

export default Guestbook;

import { Link } from 'react-router-dom';
import LegacyBadge from '../components/LegacyBadge';

const skills = ['React', 'JavaScript', 'CSS and Sass', 'Git and GitHub'];
const cards = [
  ['/projects', '💻 Projects', 'See what I am working on.'],
  ['/gallery', '📷 Gallery', 'View my photos.'],
  ['/guestbook', '✍️ Guestbook', 'Leave me a comment.'],
  ['/contact', '📩 Contact', 'Send me a message.']
];

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', margin: '1rem 0' };
const button = { padding: '0.7rem 1.2rem', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none' };
const gold = { ...button, background: '#f2a900', color: '#121212' };
const blue = { ...button, background: '#003366', color: '#ffffff' };
const card = { border: '2px solid #f2a900', borderRadius: '12px', padding: '1.2rem', color: 'inherit', textDecoration: 'none' };

const Home = () => (
  <>
    <LegacyBadge />
    <h1>Hi, I'm John Carlo.</h1>
    <p>I'm a 2nd year BSIT student at Asia Pacific College, learning web and mobile development.</p>

    <div style={row}>
      <Link to="/projects" style={gold}>See my projects</Link>
      <Link to="/contact" style={blue}>Contact me</Link>
      <a href="https://github.com/BuguinaCarl" target="_blank" rel="noreferrer" style={blue}>My GitHub</a>
    </div>

    <h2 style={{ marginTop: '2rem' }}>Explore</h2>
    <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
      {cards.map(([to, title, text]) => (
        <Link key={to} to={to} style={card}>
          <h3>{title}</h3>
          <p>{text}</p>
        </Link>
      ))}
    </div>

    <h2 style={{ marginTop: '2rem' }}>What I'm learning</h2>
    <div style={row}>
      {skills.map((skill) => (
        <span key={skill} style={{ ...blue, borderRadius: '999px' }}>{skill}</span>
      ))}
    </div>
  </>
);

export default Home;
import { Link } from 'react-router-dom';
import LegacyBadge from '../components/LegacyBadge';

const Home = () => (
  <>
    <LegacyBadge />
    <h1>Hi, I'm John Carlo.</h1>
    <p>I build web and mobile apps, and I'm looking for OJT opportunities.</p>
    <p><Link to="/projects">See my projects</Link></p>
  </>
);

export default Home;

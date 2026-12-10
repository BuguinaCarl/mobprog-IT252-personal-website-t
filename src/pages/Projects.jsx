import { memo, useState, useMemo, useCallback, useTransition } from 'react';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';

// memo lets useCallback actually prevent card re-renders
const LoggedProjectCard = memo(withLogger(ProjectCard, 'ProjectCard'));

// Sample data: replace with your real projects
const projects = [
  { id: 1, title: 'APC Shuttle Tracker', course: 'MOBPROG', techStack: ['React Native', 'Firebase'], isCompleted: true },
  { id: 2, title: 'Makati Cafeteria Queue App', course: 'WEBPROG', techStack: ['React', 'Node.js'], isCompleted: false },
  { id: 3, title: 'SoCIT Org Portal', course: 'SYSARCH', techStack: ['React', 'Sass'], isCompleted: true }
];

const Projects = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  const filteredProjects = useMemo(
    () => projects.filter((p) => (filter === 'ALL' ? true : p.isCompleted)),
    [filter]
  );
  const handleSelect = useCallback((id) => setSelectedId(id), []);
  const closeModal = useCallback(() => setSelectedId(null), []);
  const changeFilter = (next) => startTransition(() => setFilter(next));

  return (
    <>
      <div className="filters">
        <button onClick={() => changeFilter('ALL')}>All projects</button>
        <button onClick={() => changeFilter('COMPLETED')}>Completed only</button>
        {isPending && <span>Filtering...</span>}
      </div>
      <div className="project-grid">
        {filteredProjects.map((proj) => (
          <LoggedProjectCard key={proj.id} {...proj} onSelect={handleSelect} />
        ))}
      </div>
      <Modal project={projects.find((p) => p.id === selectedId)} onClose={closeModal} />
    </>
  );
};

export default Projects;

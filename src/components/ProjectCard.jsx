const ProjectCard = ({ id, title, course, techStack, isCompleted, onSelect }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.2rem',
    color: '#121212', // keeps text readable in dark mode
    backgroundColor: isCompleted ? '#ffffff' : '#fff8e7',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  };

  let statusBadge;
  if (isCompleted) {
    statusBadge = <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>;
  } else {
    statusBadge = <span style={{ color: '#a35200', fontWeight: 'bold' }}>⏳ Ongoing</span>;
  }

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p><small>Subject: {course}</small></p>
      <p>Tech: {techStack.join(', ')}</p>
      <div style={{ margin: '10px 0' }}>{statusBadge}</div>
      <button onClick={() => onSelect(id)}>View details</button>
    </div>
  );
};

export default ProjectCard;

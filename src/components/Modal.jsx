import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return createPortal(
    <div className="overlay">
      <div className="dialog" role="dialog" aria-modal="true" aria-label={project.title}>
        <h2>{project.title}</h2>
        <p>{project.isCompleted ? 'Completed' : 'In progress'} • {project.course}</p>
        <button onClick={onClose} autoFocus>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};

export default Modal;

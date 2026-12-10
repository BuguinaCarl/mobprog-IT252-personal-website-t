const AI_CHAT_LINK = ''; // paste your shared Claude chat link between the quotes

const resources = [
  ['React documentation', 'https://react.dev'],
  ['Vite documentation', 'https://vite.dev'],
  ['React Router documentation', 'https://reactrouter.com'],
  ['Sass documentation', 'https://sass-lang.com']
];

const Resources = () => (
  <>
    <h1>Resources</h1>
    <ul style={{ margin: '1rem 0 1rem 1.5rem' }}>
      {resources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
    </ul>
    <p>AI assistance: Claude (Anthropic) helped generate and fix the code.</p>
    {AI_CHAT_LINK && <p><a href={AI_CHAT_LINK}>View the AI queries and responses</a></p>}
  </>
);

export default Resources;

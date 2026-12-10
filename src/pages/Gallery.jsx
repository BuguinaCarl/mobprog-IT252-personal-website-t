// Shows every picture you put in src/img
const files = import.meta.glob('../img/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true, import: 'default'
});

const Gallery = () => {
  const photos = Object.entries(files);

  return (
    <>
      <h1>Gallery</h1>
      {photos.length === 0 && <p>No photos yet.</p>}
      <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
        {photos.map(([path, src]) => {
          const name = path.split('/').pop().replace(/\.\w+$/, '');
          return (
            <figure key={path}>
              <img src={src} alt={name}
                style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px' }} />
              <figcaption>{name}</figcaption>
            </figure>
          );
        })}
      </div>
    </>
  );
};

export default Gallery;

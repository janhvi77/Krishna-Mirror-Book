import './BookPreview.css';

function BookPreview() {
  const pages = [
    {
      image: '/page3.jpg',
      title: 'A Beautiful Beginning'
    },
    {
      image:'/page3.jpg',
      title: 'Understanding Feelings'
    },
    {
      image: '/page3.jpg',
      title: 'Learning With Krishna'
    }
  ];

  return (
    <section className="book-preview" id="preview">

      <div className="preview-heading">
        <span>TAKE A LITTLE LOOK INSIDE</span>
        <h2>A Glimpse Into the Book</h2>
        <p>Every page holds a little lesson and a beautiful discovery.</p>
      </div>

      <div className="preview-container">
        {pages.map((page, index) => (
          <div className="preview-card" key={index}>
            <div className="preview-image">
              <img src={page.image} alt={page.title} />
            </div>

            <h3>{page.title}</h3>
          </div>
        ))}
      </div>

      <div className="preview-footer">
        <p>Curious to explore the complete story?</p>
        <a href="#order" className="preview-btn">
          Explore the Book →
        </a>
      </div>

    </section>
  );
}

export default BookPreview;
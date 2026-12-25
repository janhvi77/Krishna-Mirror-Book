import './BookIntro.css';

function BookIntro() {
  return (
    <section className="book-intro" id="about">

      <div className="book-intro-image">
        <img src="/cover.png" alt="Krishna's Mirror Book Cover" />
      </div>

      <div className="book-intro-content">

        <span className="intro-label">A BOOK THAT INSPIRES</span>

        <h2>
          You Are More Than
          <span> What You See in the Mirror.</span>
        </h2>

        <p>
          Krishna's Mirror is a Gita-inspired confidence story
          that helps children discover their inner strength,
          understand their emotions and believe in themselves.
        </p>

        <div className="book-benefits">
          <div>✦ Discover inner strength</div>
          <div>✦ Build self-confidence</div>
          <div>✦ Learn through Krishna's wisdom</div>
        </div>

        <a href="#book-details" className="book-intro-btn">
          Discover the Book →
        </a>

      </div>

    </section>
  );
}

export default BookIntro;
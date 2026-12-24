import './Hero.css';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-subtitle">
          A JOURNEY OF LOVE, WISDOM & DIVINITY
        </p>

        <h1>
  Every Child Has a
  <span>Little Krishna Within.</span>
</h1>

       <p className="hero-description">
  A beautiful journey inspired by the Bhagavad Gita,
  helping children discover confidence, courage
  and self-belief.
</p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Discover the Story →
          </button>

          <button className="secondary-btn">
            Buy the Book
          </button>
        </div>

      </div>

      <div className="hero-image">
        <img
          src="/krishna-hero.png"
          alt="Krishna storybook illustration"
        />
      </div>

    </section>
  );
}

export default Hero;
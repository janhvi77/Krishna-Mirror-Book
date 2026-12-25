import './StoryJourney.css';

const journey = [
  {
    number: '01',
    label: 'THE BEGINNING',
    title: 'When Words Hurt',
    description:
      'A child faces teasing, feels left out and begins questioning their own worth.',
    keywords: ['Teasing', 'Loneliness', 'Self-doubt'],
    theme: 'challenge'
  },
  {
    number: '02',
    label: 'THE TURNING POINT',
    title: "Krishna's Wisdom",
    description:
      'Krishna guides the child through lessons inspired by the Bhagavad Gita, helping them discover courage, self-worth and emotional strength.',
    keywords: ['Bhagavad Gita', 'Courage', 'Self-worth'],
    theme: 'guidance',
    lesson: 'Your worth is not defined by what others say.'
  },
  {
    number: '03',
    label: 'THE TRANSFORMATION',
    title: 'Finding Inner Strength',
    description:
      'The child learns to value themselves, express their feelings and seek help from trusted adults.',
    keywords: ['Confidence', 'Expression', 'Growth'],
    theme: 'growth'
  }
];

function StoryJourney() {
  return (
    <section className="story-journey" id="journey">

      <div className="journey-heading">
        <span className="journey-eyebrow">
          MORE THAN JUST A STORY
        </span>

        <h2>
          Every Child Has a Story.
          <span> Every Heart Has Strength.</span>
        </h2>

        <p>
          A meaningful journey that helps children understand
          difficult emotions and discover the strength within.
        </p>
      </div>

      <div className="journey-track">

        <div className="journey-line"></div>

        {journey.map((item) => (
          <div
            className={`journey-step ${item.theme}`}
            key={item.number}
          >

            <div className="journey-marker">
              {item.number}
            </div>

            <div className="journey-card">

              <span className="journey-label">
                {item.label}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              {item.lesson && (
                <div className="gita-lesson">
                  <span>✦ KRISHNA'S MESSAGE</span>
                  <p>“{item.lesson}”</p>
                </div>
              )}

              <div className="journey-keywords">
                {item.keywords.map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="journey-message">
        <span className="message-symbol">✦</span>

        <p>
          A child's worth is never defined by what others say.
        </p>

        <span className="message-caption">
          THE HEART OF KRISHNA'S MIRROR
        </span>
      </div>

    </section>
  );
}

export default StoryJourney;
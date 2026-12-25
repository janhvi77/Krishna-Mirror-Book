import './Cards.css';
import BansuriDivider from './BansuriDivider';

function Cards() {

  const cardData = [
   {
  number: '01',
  label: 'UNDERSTAND',
  title: 'Understand Your Emotions',
  description: 'Recognise your feelings, understand your reactions and learn healthy ways to handle teasing and difficult emotions with Krishna’s guidance.',
  image: '/understand.png'
},
    {
  number: '02',
  label: 'LEARN',
  title: 'Learn Through Krishna’s Wisdom',
  description: 'Discover lessons from the Bhagavad Gita about kindness, courage, patience and self-control.',
  image: '/learn.png'
},
    {
  number: '03',
  label: 'GROW',
  title: 'Grow With Confidence',
  description: 'Build confidence, develop positive behaviour and learn to respond to difficult situations wisely.',
  image: '/confidance.png'
}
  ];

  return (
    <section className="cards-section">

      <div className="cards-heading">
        <span>A JOURNEY WITH LITTLE KRISHNA</span>
        <h2>Grow With Every Story</h2>
        <p>Little stories, beautiful lessons and a world full of magic.</p>
        <BansuriDivider />
      </div>

      <div className="cards-container">

        {cardData.map((card) => (
          <div className="story-card" key={card.number}>

            <div className="story-card-image">
              <img src={card.image} alt={card.title} />
              <span>{card.number}</span>
            </div>

            <div className="story-card-content">
              <small>{card.label}</small>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Cards;
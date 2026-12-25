import './AboutAuthor.css'; function AboutAuthor() { return (
<section className="author-section" id="about-author">

    <div className="author-topline">
        <span>THE CREATIVE MIND</span>
        <span className="author-line"></span>
        <span>KRISHNA'S MIRROR</span>
    </div>

    <div className="author-container">

        <div className="author-content">

            <span className="author-eyebrow">
            MEET THE AUTHOR
          </span>

            <h2>
                The Heart
                <span> Behind </span> the Story.
            </h2>

            <p className="author-name">
                Ar. Pooja Baraskar Pokale
            </p>

            <p className="author-description">
                The author of Krishna's Mirror, Pooja Baraskar Pokale is an architect and educator who brings her creative and educational perspectives to the world of children's storytelling.
            </p>

            <div className="author-roles">
                <span>Author</span>
                <span>Architect</span>
                <span>Educator</span>
            </div>

            <div className="author-inspiration">
                <span>THE STORY BEHIND THE BOOK</span>
                <p>
                    A story that encourages children to look beyond appearances and recognise the worth within themselves.
                </p>
            </div>

        </div>

        <div className="author-visual">

            <div className="author-image-frame">
                <img src="/Authorimg.png"
                 alt="Ar. Pooja Baraskar Pokale, author of Krishna's Mirror" />
            </div>

            <div className="author-image-caption">
                <span>THE CREATOR</span>
                <h3>Pooja Baraskar Pokale</h3>
            </div>

            <div className="author-decoration">✦</div>

        </div>

    </div>

</section>
); } export default AboutAuthor;
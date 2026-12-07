export default function AboutPage() {
  return (
    <div className="page on" id="about">
      <section>
        <div className="wrap narrow">
          <h1>About VEDAVERBA</h1>
          <p>
            The name joins <em>Veda</em>, Sanskrit for knowledge, and{" "}
            <em>verba</em>, Latin for words. It reflects our belief that words
            are the way to knowledge, people and opportunity.
          </p>
          <p>
            Many people study French for years and still freeze when they have
            to speak. VEDAVERBA exists to change that. Our classes are small,
            practical and cheerful, and you speak French from the very first
            lesson.
          </p>
          <h2>Our mission</h2>
          <p>
            To educate without boundaries and help every learner speak,
            understand and enjoy French with confidence.
          </p>
          <h2 id="teacher">Meet your teacher</h2>
          <div className="tcard">
            <div className="thead">
              <img
                src="/images/vanshika-yadav.jpg"
                alt="Vanshika Yadav, French tutor"
              />
              <div>
                <h3>Vanshika Yadav</h3>
                <p className="role">French Tutor</p>
              </div>
            </div>
            <div className="chips">
              <span>4 yrs experience</span>
              <span>Patient</span>
              <span>Encouraging</span>
              <span>Structured</span>
            </div>
            <p className="tquote">
              I help students learn French in a practical, supportive way,
              focusing on communication, confidence, and steady progress.
            </p>
            <h4>Background</h4>
            <p>
              I started learning French in college in 2017 while studying for my
              Bachelor’s in Hotel Management. I loved the language so much that
              I earned my DELF B2 certification and turned it into a teaching
              career. Over the past four years, I have helped students improve
              their speaking, writing, grammar, and pronunciation through clear,
              personalized lessons.
            </p>
            <h4>Why I teach</h4>
            <p>
              Speaking and writing are where students see real progress. When
              learners can express themselves clearly, even in simple sentences,
              their confidence grows quickly. I also enjoy making grammar and
              pronunciation easy to understand through practical examples.
            </p>
            <h4>What I love teaching</h4>
            <p>
              My background in hotel management taught me how important clear
              communication is, and I enjoy helping students use French in real
              situations like travel, work, and everyday conversation. Nothing
              is more rewarding than watching a student go from hesitant to
              confident.
            </p>
            <h4>What you’ll take away</h4>
            <ul>
              <li>
                Confidence to speak French in exams, travel, work, and daily
                life
              </li>
              <li>A strong grammar foundation</li>
              <li>Clear, measurable progress with every lesson</li>
            </ul>
            <h4>Certifications</h4>
            <p>DELF B2</p>
            <h4>Fun fact</h4>
            <p>
              I speak French, English, and Hindi, I can hold conversations in
              Spanish, and I’ve studied Japanese up to JLPT N5. Learning several
              languages helps me understand the challenges my students face and
              explain concepts simply.
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap narrow">
          <h2>What we value</h2>
          <p>
            <strong>Confidence.</strong> Mistakes are part of learning, and
            nobody is made to feel small.
          </p>
          <p>
            <strong>Clarity.</strong> Grammar explained in simple English with
            plenty of examples.
          </p>
          <p>
            <strong>Culture.</strong> French music, food, film and everyday life
            in every level.
          </p>
          <p>
            <strong>Community.</strong> Learners practise together and cheer
            each other on.
          </p>
        </div>
      </section>
    </div>
  );
}

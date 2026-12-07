import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import {
  EMAIL,
  LEVELS,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_FREE_DEMO,
  WHATSAPP_GENERAL,
} from "@/data/vedaverba";
import { SocialLinks } from "@/components/SocialLinks";

const HERO_WORDS =
  "Bonjour! Learning French is an adventure, not just a class.".split(" ");

export default function HomePage() {
  return (
    <div className="page on" id="home">
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>
              {HERO_WORDS.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  {index > 0 ? " " : ""}
                  <span
                    className="wd"
                    style={{ "--i": index } as CSSProperties}
                  >
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p>
              Welcome to VEDAVERBA, a French language academy where you sing,
              act, play and talk your way to fluency. Join live online classes
              for every level, from your first words to TEF / TCF Canada and
              DELF exam preparation.
            </p>
            <Link className="btn p" href="/level">
              Check my level
            </Link>
            <Link className="btn s" href="/courses">
              View courses
            </Link>
            <br />
            <a className="btn s" href={PHONE_TEL}>
              Call us
            </a>
            <a
              className="btn s"
              href={WHATSAPP_GENERAL}
              target="_blank"
              rel="noopener"
            >
              WhatsApp us
            </a>
          </div>
          <div className="glyph" aria-hidden="true">
            <svg viewBox="0 0 360 195">
              <use href="#lotus" />
            </svg>
            Bonjour
            <small>French language classes · book a demo class</small>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap narrow">
          <h2>Why we started</h2>
          <p>
            VEDAVERBA began with one idea: language should open doors. French
            connects you to new careers, universities, cultures and friends
            around the world. We wanted a place where anyone can learn it
            without fear and see real results.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What makes us different</h2>
          <p className="muted" style={{ maxWidth: "40em" }}>
            We turn the traditional language class into a lively, immersive
            experience.
          </p>
          <div className="grid">
            <div className="pill">
              <h3>Watch and listen</h3>
              <p>
                Short films, vlogs and French music videos. Yes, we sing along
                too.
              </p>
            </div>
            <div className="pill">
              <h3>Act it out</h3>
              <p>
                Role plays, picture descriptions and breakout-room conversations
                in every class.
              </p>
            </div>
            <div className="pill">
              <h3>Play with words</h3>
              <p>
                Write French adverts, solve riddles and master tongue twisters.
              </p>
            </div>
            <div className="pill">
              <h3>Make it fun</h3>
              <p>
                Games, quizzes and favourite film dialogues performed en
                français.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>French levels at a glance</h2>
          <div className="levels" id="levels">
            {LEVELS.map((level) => (
              <div key={level.code} className="lv">
                <b>{level.code}</b>
                <span>{level.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="free">
        <h2>Join a free demo class</h2>
        <p>
          Experience a live class before you decide. It is free and there is no
          commitment.
        </p>
        <a
          className="btn p"
          href={WHATSAPP_FREE_DEMO}
          target="_blank"
          rel="noopener"
        >
          Book my free demo class
        </a>
        <Link className="btn s" href="/level">
          Check my level first
        </Link>
      </div>

      <section>
        <div className="wrap">
          <h2>Why choose us</h2>
          <div className="grid">
            <div className="pill">
              <h3>Certified instructor</h3>
              <p>
                Learn from a qualified French teacher who gives personal
                support.
              </p>
            </div>
            <div className="pill">
              <h3>Online classes</h3>
              <p>
                Join from anywhere. Flexible timings for students and working
                adults.
              </p>
            </div>
            <div className="pill">
              <h3>Tailored learning</h3>
              <p>
                Choose a group batch, or a 1:1 course that moves at your own
                pace.
              </p>
            </div>
            <div className="pill">
              <h3>Clear progress</h3>
              <p>
                Regular feedback and a progress report so you always know where
                you stand.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What we offer</h2>
          <div className="grid">
            <div className="pill">
              <h3>Interactive activities</h3>
            </div>
            <div className="pill">
              <h3>Community benefits</h3>
            </div>
            <div className="pill">
              <h3>TEF Canada, TCF Canada and DELF preparation</h3>
            </div>
            <div className="pill">
              <h3>Small batch size</h3>
            </div>
            <div className="pill">
              <h3>Progress report</h3>
            </div>
            <div className="pill">
              <h3>Online books and notes provided</h3>
            </div>
            <div className="pill">
              <h3>Online library access</h3>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Notes, books and an online library, all included</h2>
          <p className="muted" style={{ maxWidth: "40em" }}>
            You never have to buy extra study material. Everything you need comes
            with your course.
          </p>
          <div className="grid">
            <div className="pill">
              <h3>Complete class notes</h3>
              <p>
                Clear, well-organised notes for every lesson, ready to download
                and revise.
              </p>
            </div>
            <div className="pill">
              <h3>Online books provided</h3>
              <p>
                Digital books for your level are provided to you. Read them on
                your phone, tablet or laptop, in class and at home.
              </p>
            </div>
            <div className="pill">
              <h3>Online library</h3>
              <p>
                Open access to stories, audio, worksheets and practice tests,
                available any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap narrow">
          <h2>Exam preparation: TEF Canada, TCF Canada and DELF</h2>
          <p>
            Planning to study, work or settle in Canada, or need an official
            French diploma? We prepare you for all four sections: listening,
            reading, writing and speaking. You get mock tests, speaking practice,
            writing feedback and all online books.
          </p>
          <Link className="btn p" href="/courses">
            See the exam courses
          </Link>
          <Link className="btn s" href="/level">
            Check my level
          </Link>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Learn with our blog</h2>
          <div className="grid">
            <div className="pill">
              <h3>Why you should learn French</h3>
              <p>
                Careers, travel, study abroad and the joy of a new language.
              </p>
            </div>
            <div className="pill">
              <h3>Studying in France</h3>
              <p>What to know about universities, visas and student life.</p>
            </div>
            <div className="pill">
              <h3>Easy French songs for beginners</h3>
              <p>Pick up vocabulary and rhythm by singing along.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="contact">
        <div className="wrap narrow">
          <h2>Contact us</h2>
          <p>Feedback or questions? We would love to hear from you.</p>
          <p>
            <strong>Phone and WhatsApp:</strong> {PHONE_DISPLAY}
            <br />
            <strong>Email:</strong> {EMAIL}
          </p>
          <a className="btn p" href={PHONE_TEL}>
            Call us
          </a>
          <a
            className="btn p"
            href={WHATSAPP_GENERAL}
            target="_blank"
            rel="noopener"
          >
            Chat on WhatsApp
          </a>
          <a className="btn s" href={`mailto:${EMAIL}`}>
            Send an email
          </a>
          <h3 style={{ marginTop: "28px" }}>Follow us</h3>
          <div className="socials" data-s>
            <SocialLinks />
          </div>
        </div>
      </section>
    </div>
  );
}

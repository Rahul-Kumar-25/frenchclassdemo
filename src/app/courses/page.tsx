import Link from "next/link";
import {
  COURSES,
  EXAMS,
  WHATSAPP_PERSONALISED,
  whatsappUrl,
} from "@/data/vedaverba";

export default function CoursesPage() {
  return (
    <div className="page on" id="courses">
      <section>
        <div className="wrap narrow">
          <h1>Courses</h1>
          <p className="muted">
            Choose a group batch or a flexible 1:1 course at every level. Fees
            are shared on enquiry.
          </p>
          <p>
            Every course includes all notes, online books and access to our
            online library. Not sure where to start?{" "}
            <Link href="/level">
              <strong>Check your level</strong>
            </Link>
            .
          </p>
          <div id="courselist">
            {COURSES.map((course) => (
              <div key={course.code} className="course">
                <h3>
                  {course.code} – {course.label} level
                </h3>
                <div className="row">
                  <div>
                    <b>{course.title} (Group)</b>
                    <small>{course.duration} · Fee on enquiry</small>
                  </div>
                  <a
                    className="btn p sm"
                    href={whatsappUrl(
                      `Hello VedaVerba, I would like to join ${course.title} (Group)`
                    )}
                    target="_blank"
                    rel="noopener"
                  >
                    Join on WhatsApp
                  </a>
                </div>
                <div className="row">
                  <div>
                    <b>{course.title} (1:1)</b>
                    <small>Flexible schedule · Price on request</small>
                  </div>
                  <a
                    className="btn p sm"
                    href={whatsappUrl(
                      `Hello VedaVerba, I would like to join ${course.title} (1:1)`
                    )}
                    target="_blank"
                    rel="noopener"
                  >
                    Join on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <h2 id="exams">Exam preparation</h2>
          <p className="muted">
            Each exam course includes mock tests, speaking practice, writing
            feedback and all online books. Please check the exact score or level
            your university or Canadian programme requires.
          </p>
          <div>
            {EXAMS.map((exam) => (
              <div key={exam.title} className="course">
                <h3>{exam.title}</h3>
                <p className="muted" style={{ margin: "0 0 6px" }}>
                  {exam.description}
                </p>
                {exam.courses.map((courseName) => (
                  <div key={courseName} className="row">
                    <div>
                      <b>{courseName}</b>
                      <small>
                        About 2 months · Mock tests and speaking practice · Fee
                        on enquiry
                      </small>
                    </div>
                    <a
                      className="btn p sm"
                      href={whatsappUrl(
                        `Hello VedaVerba, I would like to join ${courseName}`
                      )}
                      target="_blank"
                      rel="noopener"
                    >
                      Join on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <h2 id="personalised">Counselling and personalised class</h2>
          <div className="course">
            <div className="row">
              <div>
                <b>Your personalised French class</b>
                <small>
                  1 session · 1 hour · career guidance and level check
                </small>
              </div>
              <a
                className="btn p sm"
                href={WHATSAPP_PERSONALISED}
                target="_blank"
                rel="noopener"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

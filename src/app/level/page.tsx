import { LevelQuiz } from "@/components/LevelQuiz";

export default function LevelPage() {
  return (
    <div className="page on" id="level">
      <section>
        <div className="wrap narrow">
          <h1>Check my level</h1>
          <p className="muted">
            Answer 12 quick questions and see which French level suits you. It
            takes about three minutes and there is no sign-up.
          </p>
          <LevelQuiz />
        </div>
      </section>
    </div>
  );
}

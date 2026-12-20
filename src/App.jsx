import { questions } from "./data/questions";
import QuestionCard from "./components/QuestionCard";

function App() {
  const currentIndex = 0; // à changer à la main : 0, 1, 2
  const question = questions[currentIndex];

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <h1 className="text-3xl font-bold text-blue-600">JavaScript Quiz</h1>
      <p className="mt-2 text-slate-600">Number of questions: {questions.length}</p>

      <div className="mt-8">
        <QuestionCard question={question} />
      </div>
    </main>
  );
}

export default App;
import { questions } from "./data/questions";

function App() {
  console.log(questions);

  return (
    <main>
      <h1 className="text-3xl font-bold text-blue-600">JavaScript Quiz</h1>
      <p>Number of questions: {questions.length}</p>
    </main>
  );
}

export default App;
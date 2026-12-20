const LETTERS = ["A", "B", "C", "D"];

function QuestionCard({ question }) {
  return (
    <section className="rounded-lg border border-slate-300 bg-white p-6">
      <h2 className="text-xl font-semibold">{question.prompt}</h2>

      {question.code && (
        <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-sm text-slate-100">
          <code>{question.code}</code>
        </pre>
      )}

      <ul className="mt-6 space-y-3">
        {question.options.map((option, index) => (
          <li key={option}>
            <button
              type="button"
              className="flex w-full items-start gap-3 rounded-lg border border-slate-300 px-4 py-3 text-left hover:border-slate-900"
            >
              <span className="font-mono text-sm text-slate-500">{LETTERS[index]}</span>
              <span className="font-mono text-sm">{option}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default QuestionCard;
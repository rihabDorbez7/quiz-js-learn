export const questions = [
  {
    id: "js-b1",
    level: "basic",
    topic: "Type conversion",
    prompt: "What is the result of typeof null in JavaScript?",
    options: [
      "null",
      "undefined",
      "object",
      "boolean"
    ],
    answer: 2,
    hint: "This is a well-known historical behavior in JavaScript.",
    explanation: "typeof null returns 'object'. This is a historical bug in JavaScript that has been kept for compatibility."
  },
  {
    id: "js-m1",
    level: "medium",
    topic: "Closures",
    prompt: "What will this function return after being called twice?",
    code: `function createCounter() {
  let count = 0;

  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter());
console.log(counter());`,
    options: [
      "0, then 1",
      "1, then 2",
      "1, then 1",
      "undefined, then 2"
    ],
    answer: 1,
    hint: "Think about whether the inner function remembers the variable declared in the outer function.",
    explanation: "A closure allows the inner function to retain access to the variables of its outer function. The count variable is preserved between calls, so the results are 1 and 2."
  },
  {
    id: "js-a1",
    level: "advanced",
    topic: "Event loop",
    prompt: "What is the execution order of these console messages?",
    code: `console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");`,
    options: [
      "A, B, C, D",
      "A, D, B, C",
      "A, C, D, B",
      "A, D, C, B"
    ],
    answer: 3,
    hint: "Synchronous code runs first. Then consider the priority of microtasks and macrotasks.",
    explanation: "A and D execute synchronously. The Promise callback is a microtask, while setTimeout schedules a task (often called a macrotask). Microtasks are processed before the next task, giving A, D, C, B."
  }
];
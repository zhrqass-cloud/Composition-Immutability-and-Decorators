// Task 5: immutable-update
// Make a new array and new objects. Angular signals work best this way.
//
// - addTodo(list, title) returns a new list with one more todo. Its id is list.length + 1.
// - toggle(list, id) returns a new list where only this todo is a new object with done changed.
// - remove(list, id) returns a new list without this todo.
// - Do not use push or splice.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2 3 2
// false true
// Learn classes, Sleep

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

const todos: Todo[] = [
  { id: 1, title: "Learn classes", done: false },
  { id: 2, title: "Do homework", done: false },
];

// Write the functions addTodo, toggle and remove here.
// Each one returns a NEW array and does not change the old one.

const added = addTodo(todos, "Sleep");
const toggled = toggle(added, 1);
const removed = remove(toggled, 2);

console.log(todos.length, added.length, removed.length);
console.log(todos[0].done, toggled[0].done);
console.log(removed.map((todo) => todo.title).join(", "));

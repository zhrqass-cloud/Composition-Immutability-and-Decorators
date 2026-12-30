// Task 4: safe-loader
// A service catches the error and remembers it. Needs the internet.
//
// - The constructor takes baseUrl (private).
// - errors is a public array of texts that starts empty.
// - async load(id): Promise<string> reads "/users/<id>" and returns the name.
// - When response.ok is false, throw new Error("HTTP " + response.status).
// - Catch the error in the same method: save its message in errors and return "unknown". Use try, catch and instanceof.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Leanne Graham
// unknown
// HTTP 404

const API = "https://jsonplaceholder.typicode.com";

interface User {
  id: number;
  name: string;
}

// Write the class UserLoader here.

const loader = new UserLoader(API);

console.log(await loader.load(1));
console.log(await loader.load(999));
console.log(loader.errors.join(", "));

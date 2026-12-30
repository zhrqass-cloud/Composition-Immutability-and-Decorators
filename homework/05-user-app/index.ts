// Task 5: user-app
// A service that uses a client, like in Angular. Needs the internet.
//
// - First do homework 03. Copy your class ApiClient from it into this file.
// - UserService receives the ApiClient in the constructor (private).
// - It keeps a private array users.
// - async load(): Promise<void> reads "/users" with the client and saves them.
// - The getter count returns the number of users. findById(id) returns one user or undefined.
// - search(text) returns users whose name has this text. Small and big letters do not matter.
// - An async method looks like this: async load(): Promise<void> { ... } . Use await inside it.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 0
// 10
// Ervin Howell
// Clementine Bauch, Clementina DuBuque

const API = "https://jsonplaceholder.typicode.com";

interface User {
  id: number;
  name: string;
}

// Copy your class ApiClient from homework 03 here.

// Write the class UserService here.

const service = new UserService(new ApiClient(API));

console.log(service.count);
await service.load();
console.log(service.count);
console.log(service.findById(2)?.name);
console.log(service.search("CLEM").map((user) => user.name).join(", "));

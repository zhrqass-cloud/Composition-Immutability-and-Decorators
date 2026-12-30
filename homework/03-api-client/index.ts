// Task 3: api-client
// Put the request code in a class. Needs the internet.
//
// - The constructor takes baseUrl (private readonly).
// - The method async get<T>(path: string): Promise<T> reads baseUrl + path.
// - When response.ok is false, it throws new Error("HTTP " + response.status).
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Leanne Graham
// HTTP 404

// Write the class ApiClient here.

interface User { id: number; name: string; }

const client = new ApiClient("https://jsonplaceholder.typicode.com");

const user = await client.get<User>("/users/1");
console.log(user.name);

try {
  await client.get<User>("/users/999");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}

// Task 7: post-service
// A small service like in a real app. Needs the internet.
//
// - Follow the steps in the comment.
// - Do not use any.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 100
// 10
// 101
// 11
// true
// false
// 100

const API = "https://jsonplaceholder.typicode.com";

interface Post {
  id: number;
  userId: number;
  title: string;
}

// Mini project: a class that manages posts.
// Steps:
// 1. Write the class PostService with a private array posts.
// 2. async load(): Promise<void> reads "/posts" and saves them.
// 3. The getter count returns the number of posts.
// 4. byUser(userId) returns the posts of one user.
// 5. add(userId, title) adds a post. Its id is the biggest id + 1. It returns the new post.
// 6. remove(id) deletes a post and returns true, or false when there is no such id.
// 7. Do not change the code under the class.

const service = new PostService();
await service.load();

console.log(service.count);
console.log(service.byUser(1).length);
console.log(service.add(1, "My post").id);
console.log(service.byUser(1).length);
console.log(service.remove(101));
console.log(service.remove(101));
console.log(service.count);

// Task 7: class-decorator
// A decorator is a function that receives a class. Write @name above the class to call it.
//
// - Write the function register(target: Function, context: ClassDecoratorContext): void.
// - It adds the name of the class (target.name) to the array names.
// - You do not use context yet. Do not change the code under the function.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// UserService, OrderService
// 2

const names: string[] = [];

// Write the decorator register here.

@register
class UserService {}

@register
class OrderService {}

console.log(names.join(", "));
console.log(names.length);

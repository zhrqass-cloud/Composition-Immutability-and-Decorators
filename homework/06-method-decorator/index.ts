// Task 6: method-decorator
// A decorator can wrap a method and do something before it runs.
//
// - logged receives the method and returns a new function.
// - The new function prints "call <method name>" and then returns the result of the old method.
// - The name of the method is in context.name. Call the old method with method.apply(this, [a, b]).
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// call add
// 5
// call add
// 30

// Finish the decorator logged.
function logged(method: (a: number, b: number) => number, context: ClassMethodDecoratorContext) {
  return method;
}

class Calculator {
  @logged
  add(a: number, b: number): number {
    return a + b;
  }
}

const calculator = new Calculator();
console.log(calculator.add(2, 3));
console.log(calculator.add(10, 20));

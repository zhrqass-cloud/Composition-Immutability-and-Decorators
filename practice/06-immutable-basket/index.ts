// Task 6: immutable-basket
// A class that replaces its data and never changes it.
//
// - lines is a public field of type Line[] that starts empty.
// - add(title, price) adds a line with count 1. When the title is already there, its count grows by 1.
// - Every add puts a NEW array in lines. A changed line is a NEW object.
// - The getter total returns price times count of all lines. Do not use push or splice.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1 1
// 2 2
// 16

interface Line {
  title: string;
  price: number;
  count: number;
}

// Write the class Basket here. Do not change old arrays or objects: make new ones.

const basket = new Basket();
basket.add("Pen", 2);
const before = basket.lines;

basket.add("Book", 12);
basket.add("Pen", 2);

console.log(before.length, before[0].count);
console.log(basket.lines.length, basket.lines[0].count);
console.log(basket.total);

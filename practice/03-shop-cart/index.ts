// Task 3: shop-cart
// The cart does not know the prices. It asks another object.
//
// - PriceList has a private prices object. set(name, price) saves a price. get(name) returns it, or 0 for an unknown name.
// - Cart receives a PriceList in the constructor (private).
// - add(name) saves a name in a private list. The getter total adds the prices of all names.
// - The getter count returns the number of names.
// - Type of the prices object: private prices: Record<string, number> = {};
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 17
// 3

// Write the classes PriceList and Cart here.

const prices = new PriceList();
prices.set("pen", 2);
prices.set("book", 13);

const cart = new Cart(prices);
cart.add("pen");
cart.add("book");
cart.add("pen");

console.log(cart.total);
console.log(cart.count);

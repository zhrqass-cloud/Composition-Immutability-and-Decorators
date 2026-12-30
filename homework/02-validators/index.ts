// Task 2: validators
// Many classes with one interface can live in one array.
//
// - NotEmpty implements Rule: the text is not empty. Its message is "empty".
// - MinLength takes a number in the constructor. Its message is "too short".
// - HasDigit checks that the text has a number. Its message is "no digit".
// - Validator receives an array of Rule. check(text) returns the messages of all rules that fail.
// - To find a number in a text use: /[0-9]/.test(text)
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// empty, too short, no digit
// no digit
// ok

interface Rule {
  message: string;
  isValid(text: string): boolean;
}

// Write the classes NotEmpty, MinLength, HasDigit and Validator here.

const validator = new Validator([new NotEmpty(), new MinLength(4), new HasDigit()]);

console.log(validator.check("").join(", ") || "ok");
console.log(validator.check("hello").join(", ") || "ok");
console.log(validator.check("pass1").join(", ") || "ok");

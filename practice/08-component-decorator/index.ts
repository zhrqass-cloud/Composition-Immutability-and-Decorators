// Task 8: component-decorator
// This is how @Component looks: a function that returns a decorator.
//
// - Write component(config: Config). It returns a function (target: Function, context: ClassDecoratorContext): void.
// - The returned function saves config in the Map registry. The key is the name of the class.
// - To save in the Map use registry.set(key, value).
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// HelloComponent: app-hello <h1>Hello</h1>
// MenuComponent: app-menu <nav></nav>

interface Config {
  selector: string;
  template: string;
}

const registry = new Map<string, Config>();

// Write the decorator component here.

@component({ selector: "app-hello", template: "<h1>Hello</h1>" })
class HelloComponent {}

@component({ selector: "app-menu", template: "<nav></nav>" })
class MenuComponent {}

for (const [name, config] of registry) {
  console.log(`${name}: ${config.selector} ${config.template}`);
}

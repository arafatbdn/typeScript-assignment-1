# How Generics Help Build Reusable, Strictly Typed TypeScript Code

## Introduction

One of TypeScript’s biggest strengths is generics. Generics let you write functions, classes, and types that work with different data shapes while still keeping full type safety. Instead of writing separate versions of the same logic for every data type, you can write one reusable solution that adapts to the input.

## The Problem Without Generics

Without generics, developers often use `any` or duplicate code for different types. Both approaches are risky. `any` removes safety, and duplication increases maintenance cost.

```ts
function identity(value: any) {
  return value;
}
```

This function works for everything, but TypeScript cannot remember the exact type of the value that comes back. If you pass a string, TypeScript still treats the result as `any`, which means you lose type protection.

## Generics Preserve the Input and Output Type

Generics solve this by letting the caller supply the type information automatically.

```ts
function identity<T>(value: T): T {
  return value;
}
```

Now TypeScript keeps the relationship between the input and output. If the input is a string, the return value is also a string. If the input is a number, the return value is a number.

```ts
const text = identity("Hello");
const count = identity(42);
```

In this example, `text` is inferred as `string` and `count` is inferred as `number`. The function is reusable, but the types stay precise.

## Generics in Reusable Data Access

Generics become even more useful when you work with objects and keys.

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

This function can read any valid property from any object type. TypeScript ensures that the key actually exists on the object.

```ts
const user = { id: 1, name: "John Doe", age: 30 };
const name = getProperty(user, "name");
```

Here, TypeScript knows that `"name"` is a valid key and that the return type is `string`. If you try `"email"` instead, TypeScript rejects it before runtime.

## Generics Keep Code DRY

Generics also help you follow the DRY principle, which means “Don’t Repeat Yourself.” Instead of creating multiple similar functions for strings, numbers, and objects, one generic function can handle all of them safely. This reduces repetition, makes refactoring easier, and keeps your codebase smaller and cleaner.

## Conclusion

Generics let TypeScript stay flexible without losing safety. They allow you to write reusable code that still knows the exact type of the data being used. In large projects, that combination of flexibility and strict typing is one of the biggest reasons TypeScript is so powerful.

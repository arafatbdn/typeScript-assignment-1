# Why `any` Is a Type Safety Hole, and Why `unknown` Is Safer

## Introduction

TypeScript exists to make JavaScript safer by catching mistakes before they become runtime bugs. Two types often compared in TypeScript are `any` and `unknown`. They may look similar at first, but they behave very differently. `any` removes type safety, while `unknown` preserves it. That difference matters a lot when your application receives data from APIs, user input, or third-party libraries.

## Why `any` Is Dangerous

The `any` type tells TypeScript to stop checking. Once a value becomes `any`, you can access any property or call any method without an error, even if the value does not actually support it.

```ts
function printLength(value: any) {
  return value.length;
}
```

This compiles, but it can fail at runtime if `value` is not a string or array. For example, `printLength(42)` will crash because numbers do not have a `length` property. The problem is not that `any` is flexible; the problem is that it disables protection entirely.

## Why `unknown` Is Safer

`unknown` is the safer alternative for data you cannot trust yet. It allows any value to be stored, but it does not allow unsafe operations until the value is narrowed first.

```ts
function printLength(value: unknown) {
  if (typeof value === "string" || Array.isArray(value)) {
    return value.length;
  }

  return 0;
}
```

Here, TypeScript forces us to check what the value really is before using `.length`. That extra step prevents runtime errors and makes the code more reliable.

## Type Narrowing in Practice

Type narrowing is the process of reducing a broad type to a more specific one. TypeScript can narrow types using checks such as `typeof`, `instanceof`, and custom guards.

```ts
function formatValue(value: unknown) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  if (typeof value === "number") {
    return value.toFixed(2);
  }

  return "Unsupported";
}
```

In this example, TypeScript understands that inside the first block `value` is a string, and inside the second block it is a number. Narrowing gives us safe access to string and number methods without losing the flexibility of accepting unknown input.

## Conclusion

`any` is convenient, but it removes the guardrails that TypeScript is designed to provide. `unknown` keeps those guardrails in place, forcing you to prove that the data is safe before using it. For unpredictable data, `unknown` is the better choice because it supports type narrowing and helps prevent hidden bugs.

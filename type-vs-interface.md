# Type vs. Interface in TypeScript

## Introduction

There is two ways to describe data structures in TypeScript: `type`
aliases and `interface`. Though they work similarly in most of the places and they are interchangeable in most of places but they have different capabilities. Let's talk about it.

## Understanding the Differences

An `interface` is commonly used to describe an object shape. It
can be extended with `extends`, and TypeScript allows 
merging same name interfaces. It automatically merge them.

``` typescript
interface User {
  name: string;
  age: number;
}

interface Admin extends User {
  role: string;
}

interface Car {
    name:string,
    brand:string
}
interface Car {
    color:string
}

const card:Car = {
name:"Corolla",
brand:"Toyota",
color:"black"
}
```

A `type` alias can also written as object, but it supports more than
object shape. It can represent primitive types, unions,
intersections and tuples etc.

``` typescript
type User = {
  name: string;
  age: number;
};
type Age = number;
type Status = "pending" | "approved" | "rejected";
type Admin = User & { role: string };
type Coordinate = [number, number, string]
```

So both interfaces and type aliases have there own advantages. Both approaches work well for object properties, so neither is
always better.

## When Should You Choose Each?

In most of the time it recommended to use `interface` especially for object shape.Choose `type` when you need unions, intersections, tuples, or other combinations of types. But what ever you choose be consistent in your projects.

## Conclusion

Use `interface` for clear, extendable object structures and `type` for
flexible type compositions. Knowing their differences helps you choose
the right tool for each situation. Be consistent in you project and choose them wisely

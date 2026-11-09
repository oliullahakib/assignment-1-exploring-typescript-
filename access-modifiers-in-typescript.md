# Access Modifiers (public, private, protected, and readonly) in TypeScript OOP

## Introduction

Access modifiers control how class properties and methods can be
accessed in TypeScript. They help to protect data. It define which properties and methods can be accessible from where. There are three access modifiers for protecting the properties in class `public`,
`private`, and `protected`. And there is `readonly` for visibility. They all help to implement the concept Encapsulation.

## Understanding Access Modifiers

The `public` modifier allows a property or method to be accessed from
anywhere. It is the default when no modifier is specified.

``` typescript
class User {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }
}

const user = new User("Rahim");
console.log(user.name); // Rahim
```

The `private` modifier allows access properties only inside the class no others places can access the properties. Not the subclasses or directly from outside.

The `protected` modifier allows access inside that
class and its subclasses, but not directly from outside.

``` typescript
class Person {
  private password = "secret";
  protected age = 22;
}

class Student extends Person {
  showAge() {
    return this.age; // possible
  }
}

const student = new Student();
// student.age; // Error: protected
// student.password; // Error: private
```

The `readonly` modifier is only for reading the properties you can't write it.It does't allows it.

``` typescript
class Product {
  readonly id: number;

  constructor(id: number) {
    this.id = id;
  }
}

const product = new Product(101);
// product.id = 202; // Error
```

## Conclusion

Use `public` for members that should be openly accessible, `private` for
internal class data, and `protected` when subclasses need access. Use
`readonly` for values that should not be reassigned after
initialization. These features help make object-oriented TypeScript code
safer and easier to maintain.

# Preprocessor Directives and Macros

Instructions handled by the preprocessor before compilation: `#define` constants, aliases and macros, the stringifying operator `#`, and include guards.

## Preprocessor Directives / Macros

These are instructions to the compiler performed *before* the compilation process starts.

### Defining Constants

`#define` vs `const`: see [Constants](../040-Data-Types-and-Variables/README.md#constants-const).

```cpp
#define PI 3.14
```

* Wherever we use `PI`, the value `3.14` is replaced textually.
* The compiler sees `3.14` everywhere, not `PI`.
* In machine code: It is `cout << 3.14`, not `cout << PI`.

### Defining Aliases

```cpp
#define C cout
// usage
C << 10; // becomes cout << 10;
```

### Macros (Functions)

We can define small functions using `#define`.

```cpp
#define SQR(x) (x*x)
```

* If we write `SQR(5)`, it is replaced by `5*5` before compilation.

### Stringifying Operator (`#`)

```cpp
#define MSG(x) #x
```

* This converts whatever `x` is into a string (adds double quotes).
* `cout << MSG(Hello);` is equal to `cout << "Hello";`

### Include Guards (`#ifndef`)

Used to prevent header files from being included multiple times.

```cpp
#ifndef PI
    #define PI 3.1425
#endif
```

* *Logic:* Define `PI` only if it is not already defined.
* If we don't use `#ifndef` and `PI` was defined earlier, it gives an error. It is recommended to use this structure.

## Related Topics

- [Constants (`const`)](../040-Data-Types-and-Variables/README.md#constants-const) – `const` vs `#define`, `const` in functions
- [Namespaces](../215-Namespaces/README.md)
- [C++ Basics](../030-CPP-Basics/README.md) – `#include` in the first program
- [Interview Questions](../900-Interview-Questions/README.md)

## Sources

- Deep Dive in C++ (Udemy) – Section 20: Constants, Preprocessor Directives, and Namespaces ([PDF notes](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf))

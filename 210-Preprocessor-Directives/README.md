# Preprocessor Directives and Macros

Instructions handled by the preprocessor before compilation: `#define` constants, aliases and macros, the stringifying operator `#`, and include guards.

These are instructions to the compiler performed *before* the compilation process starts.

## Defining Constants

`#define` vs `const`: see [Constants](../040-Data-Types-and-Variables/README.md#constants-const).

```cpp
#define PI 3.14
```

* Wherever we use `PI`, the value `3.14` is replaced textually.
* The compiler sees `3.14` everywhere, not `PI`.
* In machine code: It is `cout << 3.14`, not `cout << PI`.

## Defining Aliases

```cpp
#define C cout
// usage
C << 10; // becomes cout << 10;
```

## Macros (Functions)

We can define small functions using `#define`.

```cpp
#define SQR(x) (x*x)        // wrong: SQR(a+1) becomes (a+1*a+1)
#define SQR(x) ((x)*(x))    // correct: SQR(a+1) becomes ((a+1)*(a+1))
```

* If we write `SQR(5)`, it is replaced by `5*5` before compilation.
* Always put brackets around each parameter and around the whole body, because the replacement is purely textual.
* *Warning:* `SQR(i++)` becomes `((i++)*(i++))`, so `i++` is evaluated twice (undefined behaviour). Don't pass expressions with side effects to macros.

## Stringifying Operator (`#`)

```cpp
#define MSG(x) #x
```

* This converts whatever `x` is into a string (adds double quotes).
* `cout << MSG(Hello);` is equal to `cout << "Hello";`

## Conditional Define (`#ifndef`)

```cpp
#ifndef PI
    #define PI 3.1425
#endif
```

* *Logic:* Define `PI` only if it is not already defined.
* Redefining a macro with exactly the same value is allowed. Redefining it with a *different* value is diagnosed by the compiler (usually a warning, e.g. `"PI" redefined`). This structure avoids that.

## Include Guards

Used to prevent a header file from being included multiple times in the same `.cpp` file.

```cpp
// my_header.h
#ifndef MY_HEADER_H
#define MY_HEADER_H

// ... declarations ...

#endif
```

* The first time the header is included, `MY_HEADER_H` is not defined, so the contents are kept and `MY_HEADER_H` gets defined. The next time, everything is skipped.
* `#pragma once` at the top of the header does the same job in one line (non-standard, but supported by all major compilers).

## Other Directives

* `#include <file>` searches the system/library paths (e.g. `<iostream>`); `#include "file"` searches the current folder first (for our own headers).
* `#ifdef X` / `#if expr` / `#elif` / `#else` / `#endif` keep or skip code depending on whether `X` is defined or `expr` is true.
* `#undef X` removes the definition of macro `X`.
* Token pasting `##` joins two tokens into one: `#define JOIN(a, b) a##b` makes `JOIN(my, Var)` become `myVar`.

## Sources

- Deep Dive in C++ – my section notes: [Section 20: Constants, Preprocessor Directives, and Namespaces](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf)

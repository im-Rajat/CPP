# Modern C++ (C++11 and later)

Modern C++ features are kept with the topic they belong to. This page is the index, so you can review "what C++11 added" in one go.

## C++11 Features

| Feature | What it does | Where it is explained |
|---|---|---|
| `auto`, `decltype` | Type inference | [Data Types & Variables](../040-Data-Types-and-Variables/README.md#type-inference-auto-and-decltype-c11) |
| `nullptr` | Type-safe null pointer | [Pointers & References](../090-Pointers-and-References/README.md#null-pointers) |
| Smart pointers (`unique_ptr`, `shared_ptr`, `weak_ptr`) | Automatic memory management | [Pointers & References](../090-Pointers-and-References/README.md#smart-pointers-c11) |
| Range-based `for` loop | Iterate over arrays/containers | [Loops](../070-Loops/README.md), [Arrays](../080-Arrays/README.md) |
| rvalue reference (`&&`) | Reference that binds to temporary values, used for move semantics | [Pointers & References](../090-Pointers-and-References/README.md#lvalue-and-rvalue-c11) |
| Move semantics (`std::move`) | Move constructor / move assignment take a temporary's data instead of copying | [Constructors & Destructors](../140-Constructors-and-Destructors/README.md#move-constructor-and-move-assignment-c11) |
| Lambda expressions | Unnamed (inline) functions | [Functions](../110-Functions/README.md#lambda-expressions-c11) |
| `using` type alias | `using RajatInteger = int;`, a newer way to write `typedef` | [Data Types & Variables](../040-Data-Types-and-Variables/README.md#typedef) |
| Brace (uniform) initialization | `int c {10};` | [Data Types & Variables](../040-Data-Types-and-Variables/README.md#declaration-and-initialization) |
| In-class initializers, delegating constructors | Default member values, one constructor calling another | [Constructors & Destructors](../140-Constructors-and-Destructors/README.md#c11-in-class-initializer-delegation-of-constructors) |
| `final` | Stop a class being inherited or a virtual function being overridden | [Inheritance](../160-Inheritance/README.md#the-final-keyword-c11) |
| `override` | Compiler checks that a function really overrides a `virtual` base function | [Polymorphism](../170-Polymorphism/README.md#function-overriding) |
| `noexcept` | Function promises not to throw (replaces `throw()`) | [Exception Handling](../190-Exception-Handling/README.md#important-points) |
| `std::array` | Fixed-size STL array | [Arrays](../080-Arrays/README.md) |
| `forward_list`, `unordered_map`, `unordered_set` | Singly linked list; hash-table map and set | [STL](../230-STL/README.md#2-containers) |

> **From C (not a C++11 feature):** Ellipses (`...`) for a variable number of arguments come from C (`<cstdarg>`): see [Functions](../110-Functions/README.md#ellipses-variable-number-of-arguments). The C++11 way is variadic templates.

## Later Standards

When you learn C++14/17/20 features, add them to their topic note and list them here in a new table.

## Sources

- Deep Dive in C++ – my section notes: [Section 24: C++11](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf)

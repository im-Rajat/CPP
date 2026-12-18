# Modern C++ (C++11 and later)

Modern C++ features are kept with the topic they belong to. This page is the index, so you can review "what C++11 added" in one go.

## C++11 Features

| Feature | What it does | Where it is explained |
|---|---|---|
| `auto`, `decltype` | Type inference | [Data Types & Variables](../040-Data-Types-and-Variables/README.md#type-inference-auto-and-decltype-c11) |
| `nullptr` | Type-safe null pointer | [Pointers & References](../090-Pointers-and-References/README.md#null-pointers) |
| Smart pointers (`unique_ptr`, `shared_ptr`, `weak_ptr`) | Automatic memory management | [Pointers & References](../090-Pointers-and-References/README.md#smart-pointers-c11) |
| Range-based `for` loop | Iterate over arrays/containers | [Loops](../070-Loops/README.md), [Arrays](../080-Arrays/README.md) |
| Lambda expressions | Unnamed (inline) functions | [Functions](../110-Functions/README.md#lambda-expressions-c11) |
| Ellipses (`...`) | Variable number of arguments (from C) | [Functions](../110-Functions/README.md#ellipses-variable-number-of-arguments) |
| In-class initializers, delegating constructors | Default member values, one constructor calling another | [Constructors & Destructors](../140-Constructors-and-Destructors/README.md#c11-in-class-initializer-delegation-of-constructors) |
| `final` | Stop a class being inherited or a virtual function being overridden | [Inheritance](../160-Inheritance/README.md#the-final-keyword-c11) |
| `std::array` | Fixed-size STL array | [Arrays](../080-Arrays/README.md) |

## Later Standards

When you learn C++14/17/20 features, add them to their topic note and list them here in a new table.

## Sources

- Deep Dive in C++ (Udemy) – Section 24: C++11 ([PDF notes](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf))

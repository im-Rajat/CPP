# Rajat's C++ Notes

Topic-wise C++ notes. Every topic has **one** note that combines what I learned from all courses, tutorials and articles. Courses are only *sources*: they're cited at the bottom of each note, not separate copies of the notes.

## Topics

| # | Topic | Covers |
|---|---|---|
| 010 | [Essential Fundamentals](010-Essential-Fundamentals/README.md) | How a computer works, number systems & conversions, languages, compiler vs interpreter, OS |
| 020 | [Program Development](020-Program-Development/README.md) | Programming paradigms, flowcharts, build steps, main memory sections |
| 030 | [C++ Basics](030-CPP-Basics/README.md) | What C++ is, first program, program structure, IDE setup, comments, input, style |
| 040 | [Data Types & Variables](040-Data-Types-and-Variables/README.md) | Primitive/derived/user-defined types, modifiers, variables, literals, enum, typedef, type conversion |
| 050 | [Operators](050-Operators/README.md) | Arithmetic, assignment, relational, logical, bitwise, increment/decrement, precedence, math functions |
| 060 | [Conditional Statements](060-Conditional-Statements/README.md) | if/else, else-if ladder, ternary, switch, short-circuiting, dynamic declaration |
| 070 | [Loops](070-Loops/README.md) | for, while, do-while, range-based for, break/continue |
| 080 | [Arrays](080-Arrays/README.md) | 1D/2D arrays, for-each, references in arrays, `std::array` |
| 090 | [Pointers & References](090-Pointers-References/README.md) | Pointers, heap, pointer arithmetic, problems with pointers, const pointers, references |
| 100 | [Strings](100-Strings/README.md) | char arrays, `<cstring>`, `std::string`, iterators |
| 110 | [Functions](110-Functions/README.md) | Overloading, default args, parameter passing, return by address/reference, scope, static, recursion, function pointers |
| 120 | [Structures](120-Structures/README.md) | `struct` |
|  | **OOPS (Object-Oriented Programming): 130 – 180** |  |
| 130 | [Introduction to OOPS (Classes & Objects)](130-Introduction-to-OOPS/README.md) | What OOP is, the 4 principles, classes, objects on heap, data hiding, accessors/mutators, `::`, inline, `this`, struct vs class |
| 140 | [Constructors & Destructors](140-Constructors-and-Destructors/README.md) | Constructor types, shallow/deep copy, destructors, virtual destructors, delegation |
| 150 | [Operator Overloading](150-Operator-Overloading/README.md) | Member, friend and insertion operator overloading |
| 160 | [Inheritance](160-Inheritance/README.md) | Constructors in inheritance, is-a/has-a, access specifiers, types, diamond problem, base pointer to derived object |
| 170 | [Polymorphism](170-Polymorphism/README.md) | Overriding, virtual functions, runtime polymorphism, pure virtual, abstract classes |
| 180 | [Friend, Static & Inner Classes](180-Friend-Static-and-Inner-Classes/README.md) | Friend functions/classes, static members, nested classes |
| 190 | [Exception Handling](190-Exception-Handling/README.md) | try/throw/catch, throwing objects, multiple catch |
| 200 | [Templates](200-Templates/README.md) | Function templates, class templates |
| 210 | [Constants, Preprocessor & Namespaces](210-Constants-Preprocessor-Namespaces/README.md) | `const`, `#define`, macros, include guards, namespaces |
| 220 | [I/O Streams & Files](220-IO-Streams-and-Files/README.md) | Streams, file read/write, serialization, text vs binary, manipulators |
| 230 | [STL](230-STL/README.md) | Containers, iterators, algorithms, vector, map, STL cheat sheet |
| 240 | [Modern C++ (C++11 and later)](240-Modern-CPP/README.md) | auto, final, lambdas, smart pointers, ellipsis |

**Also:**

- [Interview Questions](900-Interview-Questions/README.md): C/C++ interview Q&A
- [Projects](910-Projects/README.md): practice projects
- [Resources](950-Resources/README.md): reference card, coding patterns
- [Archived](000-Archived/README.md): raw course material and archived OneNote/PDF notes

## How to add new notes

1. Learned something new? Find its **topic** in the table above, wherever you learned it.
2. Add it to that topic's `README.md` in the right section. If a section already covers it, extend that section; don't write a second copy.
3. Put runnable examples in the topic's `code/` folder and diagrams in `images/`. List new code files under **Code Files**.
4. Add where you learned it under the topic's **Sources** section.
5. New topic? Create a folder with a number between its neighbours (for example `085-Smart-Pointers`), then add it to this table and to `nav` in `mkdocs.yml`.

## Sources

- [Deep Dive in C++ (Udemy)](https://www.udemy.com/course/cpp-deep-dive/): see [000-Archived/Deep-Dive-in-CPP](000-Archived/Deep-Dive-in-CPP/README.md) for the section → topic map
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)
- [C++ Core Guidelines](https://github.com/isocpp/CppCoreGuidelines/blob/master/CppCoreGuidelines.md)
- GeeksForGeeks, ChatGPT
- Online IDE: [onlinegdb.com](https://www.onlinegdb.com)

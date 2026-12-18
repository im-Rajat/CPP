# C++ Basics

What C++ is, how it differs from C, the structure of a first program, comments, console input/output, program termination and indentation styles.

## Introduction: What is C++

- C++ is a popular programming language.
- C++ is an extension to the C language.
- The language has major updates like: C++11, C++14, C++17, C++20.
- C++ is an object oriented language.

### Main Difference between C and C++

- C++ is an extension of C, both languages have similar syntax.
- The main difference is C++ supports OOPS i.e. classes & objects, while C doesn't.

## Compiler and IDE Setup

We can use an online IDE to start coding immediately without installation.

**Online IDE:** [https://www.onlinegdb.com/](https://www.onlinegdb.com/)

## Simple C++ Program

```cpp
#include <iostream>    // #include<bits/stdc++.h>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}
```

- **Line 1 : `#include <iostream>`** is a header file library that lets us work with input and output objects, such as `cout` (used in line 5).
    - Header files add functionality to C++ programs.
- **Line 2 : `using namespace std;`** means that we can use names for objects and variables from the standard library.
- **Line 4 : `int main() {`** This is a function. Any code inside its curly brackets `{}` will be executed.
- **Line 6 : `return 0;`** A return value of 0 usually indicates that the program terminated successfully. A non-zero value typically signifies an error or an abnormal termination.
    - Not mandatory, just a good practice.
    - Every C++ statement ends with a semicolon `;`

**Note:** Both `\n` and `endl` are used to create new lines. However, `\n` is generally preferred as it is slightly more performant.

### Program Omitting Namespace

You can omit the `using namespace std` line, but then you must prefix standard library objects with `std::`.

```cpp
#include <iostream>

int main() {
    std::cout << "Hello World";
    return 0;
}
```

## Basic Program Structure (with User Input)

A very basic C++ program to take user input and display it.

```cpp
#include <iostream>
#include <string> // Required for string usage

using namespace std;

int main()
{
    string name;

    cout << "Enter your name: ";
    getline(cin, name);

    cout << "Hello " << name;

    return 0;
}
```

## User Input

- We can use `cin` to get user input from the keyboard.
- `cin` is a predefined variable (object) that reads data. `cin` is pronounced "see-in". Used for input, and uses the extraction operator `(>>)`.
- `cout` is pronounced "see-out". Used for output, and uses the insertion operator `(<<)`.
- For example :

```cpp
int x; 
cout << "Type a number: "; // Type a number and press enter
cin >> x; // Get user input from the keyboard
cout << "Your number is: " << x; // Display the input value
```

## Comments

- Comments can be used to explain C++ code, and to make it more readable.
- Comments can be single-lined or multi-lined.

### Single-line Comments
- Single-line comments start with two forward slashes (`//`).
- Any text between `//` and the end of the line is ignored by the compiler (will not be executed).
- `// This is a comment`

### Multi-line Comments
- Multi-line comments start with `/*` and end with `*/`.
- Any text between `/*` and `*/` will be ignored by the compiler.
- For example :

```cpp
/* The code below will print the words Hello World!
to the screen, and it is amazing */
cout << "Hello World!";
```

## Terminating a Program

- We can use `exit(0);` for termination of a program.

## Different Indentation Styles

- Allman / BSD

    ```cpp
    while (x == y)
    {
        something();
        something_else();
    }
    ```

- K&R

    ```cpp
    while (x == y) {
        something();
        something_else();
    }
    ```

- There are many like: GNU, Whitesmiths, Ratliff, Horstmann, Pico, Lisp, APL.

## Code Files

- [basic_program.cpp](basic_program.cpp) – reads a full name with `getline(cin, name)` and prints "Hello <name>"
- [First.cpp](First.cpp) – the course's first program (same name-greeting program). Note: it declares `first_name` but then uses `name`, so it does not compile until the two names match
- [simple_program.cpp](simple_program.cpp) – "Hello World" with `using namespace std;`
- [simple_program_without_namespace.cpp](simple_program_without_namespace.cpp) – "Hello World" using the `std::` prefix instead of `using namespace std;`

## Sources

- Deep Dive in C++ – my section notes: [Section 1: Introduction](../000-Archived/Deep-Dive-in-CPP/01-Introduction/Section01-Introduction.pdf) · [Section 4: Compiler and IDE Setup](../000-Archived/Deep-Dive-in-CPP/04-Compiler-and-IDE-Setup/Section04-Compiler-and-IDE-Setup.pdf) · [Section 5: C++ Basics](../000-Archived/Deep-Dive-in-CPP/05-CPP-Basics/Section05-CPP-Basics.pdf)
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)
- Online IDE: [https://www.onlinegdb.com](https://www.onlinegdb.com)
- Indentation styles: [https://en.wikipedia.org/wiki/Indentation_style](https://en.wikipedia.org/wiki/Indentation_style)

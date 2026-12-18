# Functions

A function is a piece of a program (a block of code) that performs a specific task. It only runs when it is called.

## Introduction to Functions

- **Definition:** A function is a piece of a program that performs a specific task.
- **Input/Output:** It may take some inputs as parameters/arguments and return a result as a return value.
- **Purpose:** Functions are fundamental to procedural or modular programming.
- **Reusability:** They can be reused within the same program or across different programs as many times as needed.

> **Best Practice:** It is good practice not to have user interaction (`cin` and `cout`) inside general-purpose functions. Ideally, handle I/O in the `main` function if possible.

### Syntax

- Prototype: `return_type Function_name(parameter list) {function_body}`

    ```cpp
    int add (int num1, int num2) {
        return num1 + num2;
    }
    ```

- If a function is not returning any value then its return type should be `void`.

## Default Arguments

- **Rule:** When defining default arguments, start from the **rightmost** parameter and move to the left without skipping any.
    - *Correct*: `void fun(int a, int b = 0, int c = 0)`
    - *Incorrect*: `void fun(int a = 0, int b, int c = 0)`

    ```cpp
    int multiply(int a, int b, int c = 1) {
        return a * b * c;
    }
    cout << "x * y = " << multiply (x, y) << endl;  // 200 (c variable by-default is 1)
    cout << "x * y * z = " << multiply (x, y, z) << endl;   // 6000
    ```

- Default parameter with a string:

    ```cpp
    void myFunction(string country = "Norway") { // Default parameter
      cout << country << "\n";
    }

    int main() {
      myFunction("Sweden");
      myFunction("India");
      myFunction(); // Will use the default value "Norway"
      myFunction("USA");
      return 0;
    }
    ```

## Function Overloading

- **Definition:** Functions having the **same name** but a **different argument list** (different parameters).
- The compiler decides which function to call based on the arguments passed.

    ```cpp
    int myFunction(int x);
    float myFunction(float x);
    double myFunction(double x, double y);
    ```

- Example:

    ```cpp
    // function_overloading.cpp
    
    int sum (int a, int b) {
        return a + b;
    }
    int sum (int a, int b, int c) {
        return a + b + c;
    }
    float sum (float a, float b, float c) {
        return a + b + c;
    }

    int main() {
        int x = 10, y = 20, z = 30;
        cout << "Sum of x and y is: " << sum (x, y) << endl;        // 30
        cout << "Sum of x, y and z is: " << sum (x, y, z) << endl;      // 60 
        cout << "Sum of x, y and z is: " << sum (10.2f, 20.3f, 10.5f) << endl;  // 41
    }
    ```

- **Return Type:** The return type is **never considered** in function overloading. Functions that differ *only* in their return type cannot be overloaded.
- **Conflict:** If the function name and parameter list are exactly the same, but the return type is different, they are not overloaded. It is a **name conflict** (redefinition): we are redefining the same function again.

**Example Logic:**

$$f(x, y) \rightarrow \text{int}$$
$$f(x, y) \rightarrow \text{float}$$

*This is invalid overloading.*

## Function Templates

- Functions that are generic (generalized over the data type), written with `template <typename T>`. Instead of writing different functions for every data type, use a template `T`.
- Full notes and examples: see [Templates – Function Templates](../200-Templates/README.md#function-templates).

## Parameter Passing Methods

*(Pass by can also be called Call by, both are the same.)*

### 1. Call by Value

- **Mechanism:** Values of actual parameters are copied to formal parameters.
- **Memory:** Separate memory space is allocated for the formal parameters.
- **Modification:** Changes in the function do not affect the original variables.

    ```cpp
    void swap1(int a, int b) {   // a and b have their separate memory
        int temp = a;
        a = b;
        b = temp;
    }

    int x = 10, y = 20;
    swap1(x, y);
    cout << "x: " << x << " y: " << y << endl;  // x: 10 y: 20 (main variables didn't swap)
    ```

### 2. Call by Address (Pass by Pointer)

- **Mechanism:** The **addresses** of the variables are passed to pointers in the function.
- **Modification:** The function can modify the original variables using dereferencing.

    ```cpp
    void swap2(int *a, int *b) {
        int temp = *a;  // read the value of a from address pointed by 'a'
        *a = *b;       // assign the value of b to address pointed by 'a'
        *b = temp;     // assign the value of temporary variable 'temp' to address pointed by 'b'
    }

    int x = 10, y = 20;
    swap2(&x, &y);
    cout << "x: " << x << " y: " << y << endl;  // x: 20 y: 10
    ```

- You can achieve the same result as pass by reference by passing pointers:

    ```cpp
    void swap(int *x, int *y) {
        int z = *x;
        *x = *y;
        *y = z;
    }

    int main() {
        int a = 45, b = 35;
        swap(&a, &b); // Pass the memory addresses of a and b
        cout << "a = " << a << " b = " << b << "\n"; // a = 35 b = 45
    }
    ```

### 3. Call by Reference (C++ Only)

- Only available in C++, not in C.
- **Mechanism:** References are just a nickname/alias of a variable.
- **Syntax:** Very similar to call by value; we just use `&` on the parameter in the function definition (e.g., `void fun(int &x)`).
- To allow a function to modify a variable's value, you can pass it by reference.
- **Behavior:**
    - It works similarly to *Call by Address* regarding data modification (it modifies the actual parameters).
    - **Inline Expansion:** Often, call by reference does not generate a separate piece of machine code (stack frame). Instead, the compiler may copy the function's machine code to the place of the function call. The function will not be a separate function, it will be part of the `main` function only.
    - **If the piece of machine code of a function is copied at the place of the function call, such functions are called inline functions in C++.**
    - **When we use call by reference, the function (automatically) behaves like an inline function.**
- **Limitations:**
    - When using call by reference, avoid complex code like loops inside the function (may get warnings).
    - If complex code exists, the compiler may automatically change it to **Call by Address** logic, meaning it won't be inline anymore. Therefore we should not write complex code inside functions which use call by reference.

    ```cpp
    void swap3(int &a, int &b) {
        int temp = a;
        a = b;
        b = temp;
    }

    int x = 20, y = 10;
    swap3(x, y);
    cout << "x: " << x << " y: " << y << endl;  // x: 10 y: 20
    ```

    ```cpp
    void swapNums(int &x, int &y) {
      int z = x;
      x = y;
      y = z;
    }

    int main() {
      int firstNum = 10;
      int secondNum = 20;

      // Call the function
      swapNums(firstNum, secondNum);

      cout << firstNum << secondNum << "\n"; // Outputs 2010
      return 0;
    }
    ```

#### Comparison Diagram

```mermaid
graph TD
    subgraph "Main Memory"
    A[Variable X]
    end

    subgraph "Call by Value"
    B[Copy of X]
    A -.->|Copy Value| B
    B -->|Modify| B
    style B fill:#f9f,stroke:#333,stroke-width:2px
    end

    subgraph "Call by Address"
    C[Pointer P]
    A -.->|Pass Address| C
    C -->|Dereference| A
    style C fill:#ccf,stroke:#333,stroke-width:2px
    end

    subgraph "Call by Reference"
    D[Alias R]
    D -.->|Direct Access| A
    style D fill:#cfc,stroke:#333,stroke-width:2px
    end

```

## Return Methods

### Return by Address / Pointer

- A function can also return a pointer (address of a variable).

    ```cpp
    int* arrPtr(int size) {
        int *ptr = new int[size];

        for (int i = 0; i < size; i++) {
            ptr[i] = i * 10;
        }

        return ptr;
    }

    int *ptr = arrPtr(10);

    for (int i = 0; i < 10; i++) {
        cout << ptr[i] << " ";      // 0 10 20 30 40 50 60 70 80 90
    }
    ```

### Return by Reference

- While functions usually act as **R-values** (appearing on the right side of an assignment), returning by reference allows a function to act as an **L-value** (appearing on the left side).
- *Example:* `fun(x) = 25;` (Only possible if `fun` returns by reference).

    ```cpp
    int& ref(int &a) {
        cout << "a: " << a << endl;     // a: 10
        return a;
    }

    int x = 10;
    ref(x) = 25;
    cout << "x: " << x << endl;     // x: 25
    ```

## Variable Scope & Storage Classes

### Global vs Local Variables

| Feature | Local Variable | Global Variable |
| --- | --- | --- |
| **Location** | Inside a function | Outside all functions |
| **Scope** | Accessible only within the function | Accessible in all functions |
| **Memory** | Stack (usually) | Fixed data segment |
| **Lifespan** | Function execution time | Program execution time |

**Global Variables:**

- Declaration: Declared outside of any function or block, typically at the beginning of a C++ file or in a header file.
- Scope: Global variables have global scope, meaning they can be accessed from any part of the program, including functions and code blocks.
- Lifetime: Global variables exist for the entire duration of the program's execution.
- Initialization: They are automatically initialized to zero if no explicit initialization is provided.
- Storage: Stored in a different section of memory, typically in the data section or initialized data section.
    - A small piece of memory belongs to the data section, which is meant only for keeping global variables, and their initial value is zero.
- We can use scope resolution `::` to access the global variable if a local and a global variable have the same name.

> **Note:** Global variables reside in a specific memory section, often initialized to zero by default.

**Local Variables:**

- Declaration: Local variables are declared within a specific function, block, or scope.
- Scope: They are limited to the block or function in which they are declared and can't be accessed from outside that scope.
- Lifetime: Local variables exist only during the execution of the block or function where they are defined.
- Initialization: Local variables are not automatically initialized, and their initial values are undefined unless explicitly set.
- Storage: They are stored on the stack memory.
- Variables defined in `int main()` are also local.

### Scoping Rules

- C++ follows **Block Level Scope**. Variables declared inside a block `{ }` are only accessible within that block.
- If we define a variable with the same name as one that's already present, inside a block using `{}`, it will have its own separate memory and scope inside that block.

### Static Variables

- **Comparison:**
    - **Global Variables:** Accessible everywhere, and remain in memory throughout the program life.
    - **Static Variables:** Remain in memory throughout the program life (like Global), but are **accessible only** within the function they are declared in (like Local).
- Static variables are the variables which always remain in memory. They are just like a global variable. The only difference between a global and a static variable is that a global variable can be accessed in any function, but a static variable is accessible only inside the function in which it is declared.
- **Analogy:** Think of a static variable as a global variable hidden inside a function: it is global, but its scope/visibility is limited to a function.
- **Availability:** Static variables are available in C++ but not in Java (in the context of local function variables).

**Example of Global, Local & Static Variables:**

```cpp
// global_local_static_variables.cpp

int globalVariable = 25;    // Goes to the Initialized Data Section
int variable;        // Goes to the Uninitialized Data Section/BSS Section

void staticFunc() {
    static int num = 10;     // value of num will set to 10 only on first function call
    num++;
    cout << "num: " << num << endl;
}

int main() {

    int localVariable = 25;
    {
        int localVariable = 50;
        cout << "localVariable inside block: " << localVariable << endl;    // 50
    }
    cout << "localVariable outside block: " << localVariable << endl;       // 25

    int variable = 5;
    cout << "variable inside main(): " << variable << endl;                 // 5
    cout << "variable outside main(): " << ::variable << endl;              // 0

    // Static variable example
    staticFunc();       // num: 11
    staticFunc();       // num: 12
    staticFunc();       // num: 13
    staticFunc();       // num: 14
    return 0;
}
```

## Recursive Functions

- **Definition:** A function calling itself is called recursion.
- It must have a base condition to terminate the recursive calls.
- **Tracing Example** (with a base condition `n > 0`):
    - Printing before the recursive call (Tail Recursion, the recursive call is the last statement) -> Output: `5 4 3 2 1`
    - Printing after the recursive call (Head Recursion) -> Output: `1 2 3 4 5`
- The code below uses `num >= 0` as the condition, so `0` is printed as well:

    ```cpp
    // recursive_functions.cpp

    void recursiveFunc1(int num) {
        if (num >= 0) {
            cout << num << " ";
            recursiveFunc1(num - 1);
        }
    }

    void recursiveFunc2(int num) {
        if (num >= 0) {
            recursiveFunc2(num - 1);
            cout << num << " ";
        }
    }

    int main() {
        recursiveFunc1(5);      // 5 4 3 2 1 0
        cout << endl;
        recursiveFunc2(5);      // 0 1 2 3 4 5

        return 0;
    }
    ```

## Function Pointers

- Pointers can also be used to store the address of functions, enabling dynamic function invocation (function pointer / pointer to a function).
- **Declaration:** When we declare a pointer to a function, the pointer name must be enclosed in brackets; otherwise it will not be a pointer to a function (the compiler treats it as a function returning a pointer).
    - Declaration of pointer: `void (*fp)();`
- **Initialization** of pointer: `fp = functionName;`
- **Function call:** `(*fp)();`

    ```cpp
    void myFunction(int x) {
        // Some code
    }
    
    void (*funcPtr)(int) = myFunction;  // Pointer to a function taking an integer argument
    ```

- Example:

    ```cpp
    // function_pointer.cpp

    void display() {
        cout << "Hello" << endl;
    }

    int max(int a, int b) {
        return a > b ? a : b;
    }

    int min(int a, int b) {
        return a < b ? a : b;
    }

    int main() {
        void (*displayPtr)();       // Declaration of pointer
        displayPtr = display;       // Initialization of pointer
        (*displayPtr)();            // Function call (prints: Hello)

        int (*functionPointer)(int, int);
        functionPointer = max;      // Assigning address of 'max' to the pointer
        cout << "Maximum of 5 and 8 is: " << functionPointer(5, 8) << endl;   // Calling through the pointer (prints: 8)

        functionPointer = min;      // Assigning address of 'min' to the pointer
        cout << "Minimum of 5 and 8 is: " << functionPointer(5, 8) << endl;   // Calling through the pointer (prints: 5)

        return 0;
    }
    ```

### Polymorphism via Function Pointers

- **Concept:** A single function pointer can point to any function with the same signature (as `functionPointer` above points first to `max`, then to `min`).
- **Runtime Polymorphism:** This mechanism allows calling different functions at runtime based on what the pointer holds, achieving a form of polymorphism (similar to function overriding).

## Lambda Expressions (C++11)

* It is useful for defining unnamed functions.
* **Syntax:**
    ```cpp
    [capture_list](parameter_list) -> return_type { body };
    ```

**Examples:**

1. **Define and call a function to print "Hello":**
    ```cpp
    []() { cout << "Hello"; } ();    // () at the end is for calling the function.
    ```
2. **With parameters:**
    ```cpp
    [](int x, int y) { cout << "sum: " << x + y; };
    ```
    * *For calling:*
    ```cpp
    [](int x, int y) { cout << "sum: " << x + y; } (10, 5); // passing 10 and 5
    ```
3. **With return type:**
    ```cpp
    int x = [](int x, int y) { return x + y; } (10, 5);
    ```
    * I don't have to mention the return type, because C++ supports `auto` type deduction. So automatically, whatever the data type is, that data type is returned.
4. **Assigning to a variable:**
   Instead of calling the function immediately, we can assign it to an `auto` variable.
    ```cpp
    auto f = []() { cout << "Hello"; };
    f(); // Calling the function using reference f
    ```
5. **Explicit Return Type:**
   If we want to mention the return type (optional):
    ```cpp
    int s = [](int x, int y) -> int { return x + y; } (10, 5);
    ```

**Capture List:**

* We can access the local variables of a function inside an unnamed function (lambda), but we need to capture them using `capture_list`.
* **By Value:** If we want to access all things in scope by value, write `=`.
    * *Note:* We cannot modify captured variables by value directly (e.g., `a++` won't work unless `mutable` is used, or captured by reference).
* **By Reference:** If we want to access all things in scope by reference, write `&`.
    * To modify captured variables, we usually use reference.

**Applications:**

* We can send a lambda expression to a function as a parameter.
* Lambda expressions are very flexible for defining the scope of a function within a line or block of statements. Helpful for nested functions.
* This is a feature of **functional programming** often used in AI.

See [LambdaExpressions.cpp](code/LambdaExpressions.cpp) for capture by value `[b]`, capture by reference `[&c]` and passing a lambda to a template function.

## Ellipses: Variable Number of Arguments (`...`)

* Requires: `#include <stdarg.h>` or `#include <cstdarg>`
* Ellipses are used for taking a variable number of arguments in a function.
* *Example:* A function to find the sum of integers, where we can pass 2, 3, 5, etc., elements.
* We must tell the function how many arguments we are passing (usually the first argument).

**Syntax:**

```cpp
int sum(int n, ...) {
    // code using va_list
}
```

**Calling:**

```cpp
sum(3, 1, 3, 3);          // n=3 elements
sum(5, 1, 4, 3, 10, 2);   // n=5 elements
```

* **Mechanism:** We use `va_list`, `va_start`, `va_arg`, and `va_end` functions to work with ellipses.
* This was a feature of C language (used in `printf` and `scanf`), now available in C++.
* *Note:* C++ also has function overloading and variadic templates which help with different numbers of arguments.

## Key Notes

> If a function is not returning any value then its return type should be **void**.
>
> **Call by Value** passes just the values (copies) of the actual parameters; the actual parameters cannot be modified.
>
> Which type of functions can take a data type as a parameter? – **Templates** allow functions to accept data types as parameters (see [Templates](../200-Templates/README.md)).

## Code Files

- [function_overloading.cpp](code/function_overloading.cpp) – overloaded `sum()` functions (2 ints, 3 ints, 3 floats) and `multiply()` with a default argument
- [function_pointer.cpp](code/function_pointer.cpp) – pointers to `display()`, `max()` and `min()` and calling functions through them
- [LambdaExpressions.cpp](code/LambdaExpressions.cpp) – immediately-invoked lambdas, parameters and return values, explicit `-> int`, capture by value and by reference, and passing a lambda to a template function `fun(T x)`.
- [Ellipses.cpp](code/Ellipses.cpp) – variadic `sum(int n, ...)` using `va_list` / `va_start` / `va_arg`, called with 4 and 7 numbers.
- [global_local_static_variables.cpp](code/global_local_static_variables.cpp) – global vs local variables, block scope, `::` for the global variable, and a `static` local counter
- [parameter_calling.cpp](code/parameter_calling.cpp) – swap using call by value, call by address and call by reference
- [recursive_functions.cpp](code/recursive_functions.cpp) – printing before vs after the recursive call (`5 4 3 2 1 0` vs `0 1 2 3 4 5`)
- [return_pointer_reference.cpp](code/return_pointer_reference.cpp) – returning a heap array by pointer and returning by reference to use a function call as an L-value

## Related Topics

- [Pointers and References](../090-Pointers-and-References/README.md) – pointers, references and `const` pointers used by call by address / call by reference
- [Templates](../200-Templates/README.md) – function templates (generic functions) and class templates
- [Polymorphism](../170-Polymorphism/README.md) – function overriding and runtime polymorphism with virtual functions
- [Constants (`const`)](../040-Data-Types-and-Variables/README.md#constants-const) – `const` parameters (`const int &x`) and `const` member functions

## Sources

- Deep Dive in C++ (Udemy) – Section 11: Functions ([PDF notes](../000-Archived/Deep-Dive-in-CPP/11-Functions/Section11-Functions.pdf))
- W3Schools C++ Tutorial (personal summary) – C++ Functions, Pass By Reference, Pass By Pointer, Function Overloading (<https://www.w3schools.com/cpp/>)
- C++ Core Guidelines: [GitHub - isocpp/CppCoreGuidelines](https://github.com/isocpp/CppCoreGuidelines/blob/master/CppCoreGuidelines.md)
- Deep Dive in C++ (Udemy) – Section 20: Constants, Preprocessor Directives, and Namespaces ([PDF notes](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf)) – `const` reference parameters
- Deep Dive in C++ (Udemy) – Section 24: C++11 ([PDF notes](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf)) – lambda expressions, ellipses

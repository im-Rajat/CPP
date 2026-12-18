# Constants, Preprocessor Directives and Namespaces

`const` identifiers that cannot be modified, preprocessor directives/macros that are replaced before compilation, and namespaces that group code under a name to avoid name conflicts.

## 1. Constants

**Syntax:** `const int x = 10;`

* `x++` or `x = 5` is **not allowed**.
* It is a constant identifier, not a variable.
* When we say "constant", it means we cannot modify its value.
* `int const x = 10;` is the same as `const int x = 10;`.
* `int *ptr = &x` is **not allowed**.
    * We cannot store the address of a constant identifier in a normal pointer.
    * *Reason:* It would risk violating the constant nature of `x`.
* **Exception:** We *can* have a pointer to a constant: `const int *ptr = &x;`.

> **Summary:** Constant identifiers cannot be modified throughout the program.

### Constants vs. Preprocessor Directives (`#define`)

**We also use `#define x 10`. What is the difference?**

| Feature | `#define x 10` | `const int x = 10;` |
| :--- | :--- | :--- |
| **Type** | Preprocessor Directive (Symbolic Constant). | Constant Identifier. |
| **Scope** | Global (unless undefined). Part of the pre-compiler. | Follows variable scope rules. Part of the language/compiler. |
| **Memory** | Does **not** consume memory (text replacement). | Consumes memory. |
| **Usage** | Good for global constraints used everywhere. | Good for constants inside functions/classes. |

---

## 2. Constant Pointers & Pointers to Constants

Pointer to a constant (`const int *ptr`), constant pointer (`int *const ptr`) and constant pointer to a constant (`const int *const ptr`) are covered, with a diagram, in [Pointers and References](../090-Pointers-References/README.md).

---

## 3. Const in Functions

### Member Functions

If we want to restrict a function from modifying the data members of a class, we add `const` to the function definition.

```cpp
void Display() const {
    // Cannot modify class variables here
}
```

### Call by Reference

In standard Call by Reference, the function accesses the actual memory location, meaning it *can* modify the original variable. If we want efficiency (no copying) but safety (no modification), we use `const`.

```cpp
void fun(const int &x, int &y);
```

* `x` cannot be modified by `fun`.
* Parameters can also be made constants.

---

## 4. Preprocessor Directives / Macros

These are instructions to the compiler performed *before* the compilation process starts.

### Defining Constants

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

---

## 5. Namespaces

* **Problem:** If we have 2 functions with the same name, it gives a compiler error.
* **Solution:** To remove this ambiguity, we use **Namespaces**.
* A namespace allows us to group related functions, classes, variables, objects and other declarations under a specific name, into logical units.
* It is used to organize code and avoid name conflicts, especially in large projects or when integrating multiple libraries.
* **Scope Resolution Operator (`::`):** Used to access the namespace.

### Defining a Namespace

Define a namespace using the `namespace` keyword.

```cpp
namespace MyNamespace {
    int add(int a, int b) {
        return a + b;
    }

    class MyClass {
    public:
        void display() {
            std::cout << "Inside MyNamespace::MyClass" << std::endl;
        }
    };
}
```

The function `add` and class `MyClass` are part of `MyNamespace`.

### Using a Namespace

1. **Fully Qualify Names:** Use the namespace name as a prefix (`namespace::variable`):
    ```cpp
    int result = MyNamespace::add(3, 4);
    MyNamespace::MyClass obj;
    obj.display();
    ```
2. **`using` Keyword:** Use the `using` keyword to bring a namespace into scope (e.g., `using namespace std;`) and avoid prefixing each identifier with the namespace:
    ```cpp
    using namespace MyNamespace;
    int result = add(3, 4);  // No need for MyNamespace::
    MyClass obj;
    obj.display();
    ```
3. **Selective Use:** We can bring specific members of a namespace into scope:
    ```cpp
    using MyNamespace::add;
    int result = add(3, 4);
    ```

### Example: Two Functions with the Same Name

```cpp
#include <iostream>
using namespace std;

namespace first {
    void fun() {
        cout << "First\n";
    }
}

namespace Second {
    void fun() {
        cout << "Second\n";
    }
}

using namespace first;

int main() {
    fun();              // Calls fun() from 'first' due to 'using namespace first'
    Second::fun();      // Calls fun() from 'Second' explicitly
    std::cout << "Bye\n";
    return 0;
}
```

### Anonymous Namespaces

- An anonymous namespace is a namespace without a name.
- It is used to limit the visibility of its contents to the file in which it is declared.
    ```cpp
    namespace {
        int secret() {
            return 42;
        }
    }
    ```
- The function `secret` is only accessible within the file where it's defined.
- This is same as making the function `static`.

### Key Notes

* We can keep namespaces in separate files, include the header file, and use that namespace in our main function.
* **Syntax for accessing:** `namespace::variable`
* **Keyword to bring into scope:** `using` (e.g., `using namespace std;`)

## Code Files

- [Namespaces.cpp](code/Namespaces.cpp) – two namespaces `First` and `Second` each define `fun()`; `using namespace First` makes `fun()` call the first one, `Second::fun()` calls the other.

## Related Topics

- [Pointers and References](../090-Pointers-References/README.md) – pointer to constant, constant pointer, constant pointer to constant
- [Functions](../110-Functions/README.md) – call by reference
- [Classes and Objects](../130-Introduction-to-OOPS/README.md) – member functions
- [Interview Questions](../900-Interview-Questions/README.md)

## Sources

- Deep Dive in C++ (Udemy) – Section 20: Constants, Preprocessor Directives, and Namespaces ([PDF notes](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf))
- Personal notes: Namespace in C++ (formerly in 99_Miscellaneous)

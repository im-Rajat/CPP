# Namespaces

* **Problem:** If we have 2 functions with the same name, it gives a compiler error.
* **Solution:** To remove this ambiguity, we use **Namespaces**.
* A namespace allows us to group related functions, classes, variables, objects and other declarations under a specific name, into logical units.
* It is used to organize code and avoid name conflicts, especially in large projects or when integrating multiple libraries.
* **Scope Resolution Operator (`::`):** Used to access the namespace.

## Defining a Namespace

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

## Using a Namespace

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

## Example: Two Functions with the Same Name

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

## Anonymous Namespaces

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

## Key Notes

* We can keep namespaces in separate files, include the header file, and use that namespace in our main function.
* **Syntax for accessing:** `namespace::variable`
* **Keyword to bring into scope:** `using` (e.g., `using namespace std;`)

## Code Files

- [Namespaces.cpp](code/Namespaces.cpp) – two namespaces `First` and `Second` each define `fun()`; `using namespace First` makes `fun()` call the first one, `Second::fun()` calls the other.

## Related Topics

- [C++ Basics](../030-CPP-Basics/README.md) – `using namespace std;` and the program without it
- [Preprocessor Directives](../210-Preprocessor-Directives/README.md) – `#include`
- [Classes and Objects](../130-OOPS-Classes-and-Objects/README.md) – scope resolution operator `::`
- [Interview Questions](../900-Interview-Questions/README.md)

## Sources

- Deep Dive in C++ (Udemy) – Section 20: Constants, Preprocessor Directives, and Namespaces ([PDF notes](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf))
- Personal notes: Namespace in C++ (formerly in 99_Miscellaneous)

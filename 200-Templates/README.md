# Templates (Template Functions and Classes)

Templates are used for generic programming. Generalization is based on the data type: this allows writing a single function or class to work with different data types without rewriting code.

## Templates

- **Definition:** Templates are used for generic programming.
- **Concept:** Generalization is based on the data type. This allows writing a single function or class to work with different data types without rewriting code.

> **Template Parameter:** It allows passing a "data type" as an argument to a function or class. (Which type of functions can take a data type as a parameter? – Templates.)

## Function Templates

- **Concept:** Functions that are generic and generalized.
- **Syntax:** `template <typename T>`, which is the same as `template <class T>`.
- **Usage:** Instead of writing different functions for every data type, use a template `T` to handle various types.
- We define a generic function using the `template` keyword.

    ```cpp
    // function_template.cpp

    template <typename T>
    T sum(T num1, T num2) {
        return num1 + num2;
    }

    cout << "sum of int and int: " << sum(10, 20) << endl;                  // 30
    cout << "sum of float and float: " << sum(10.2f, 20.4f) << endl;        // 30.6
    cout << "sum of double and double: " << sum(113.21, 205.41) << endl;    // 318.62
    ```

    ```cpp
    template <class T>
    T maximum(T x, T y) {
        return x > y ? x : y;
    }

    // Usage examples:
    // maximum(10, 15);      // T becomes int
    // maximum(12.5, 9.5);   // T becomes double
    ```

### Multiple Data Types

We are not limited to a single generic type; we can use multiple template parameters.

```cpp
template <class T, class R>
void add(T x, R y) {
    std::cout << x + y;
}

// Usage example:
// add(10, 12.9); // T is int, R is double
```

## Template Classes

Templates are highly effective for creating generic data structures (like Stacks, Queues, etc.).

### Class Definition Example: Stack

Below is a generic `Stack` class where the array type `T` is defined by the template parameter.

```cpp
template <class T>
class Stack {
private:
    T s[10];
    int top;
public:
    void push(T x);
    T pop();
};
```

### Implementing Class Functions Outside the Class

When defining member functions outside the class definition, specific syntax rules must be followed:

1. **Push Function:**

    ```cpp
    template <class T>
    void Stack<T>::push(T x) {
        // Implementation logic here
    }
    ```

2. **Pop Function:**

    ```cpp
    template <class T>
    T Stack<T>::pop() {
        // Implementation logic here
    }
    ```

The complete implementation (dynamic array of size `sz`, "Stack is Full" / "Stack is Empty" checks) is in [class_template_stack.cpp](code/class_template_stack.cpp).

## Key Rules and Implementation Details

- **Mandatory Template Declaration:** For generic classes, we must write the template prefix. When implementing functions outside the class using scope resolution (`::`), we must explicitly use the template syntax.
- **Object Creation:** When creating an object of a template class, the data type must be specified explicitly:
    - `Stack<int> s;`
    - `Stack<float> s2;`
- **Syntax for Function Bodies:** Whenever a new function body starts (outside the class), we must mention the template declaration again:
    - `template <class T>`
- **Scope Resolution Syntax:** Whenever we use the class name to qualify a function, we must append `<T>`:
    - `void Stack<T>::push(T x) { ... }`
- **Keywords:** Both `class` and `typename` keywords can be used interchangeably in the template declaration (e.g., `template <typename T>`).
- **Scope of Parameters:** The validity of template parameters (like `T`) is strictly inside that specific block (function or class) only.
- **Significance:** Templates are a very powerful feature, serving as the foundation for the **Collection Framework** (such as the Standard Template Library in C++).

## Code Files

- [function_template.cpp](code/function_template.cpp) – a generic `sum()` function template called with `int`, `float` and `double`
- [class_template_stack.cpp](code/class_template_stack.cpp) – a generic `Stack<T>` class template with `push()`/`pop()` defined outside the class, used as `Stack<int>` and `Stack<float>`

## Related Topics

- [Functions](../110-Functions/README.md) – function overloading (one alternative to function templates)
- [STL](../230-STL/README.md) – the Standard Template Library, built on templates

## Sources

- Deep Dive in C++ (Udemy) – Section 19: Template Functions and Classes ([PDF notes](../000-Archived/Deep-Dive-in-CPP/19-Template-Functions-and-Classes/Section19-Template-Functions-and-Classes.pdf))
- Deep Dive in C++ (Udemy) – Section 11: Functions (function templates part) ([PDF notes](../000-Archived/Deep-Dive-in-CPP/11-Functions/Section11-Functions.pdf))

# Pointers and References

Pointers are a type of variable in C++. They are variables used for storing the address of data.

## What is a Pointer?

- Pointer is a type of variable that store memory address.
- We have 2 types of variables:
    - **Data variables (used for storing data):** `int x = 10;`
    - **Address variable (used for storing address):** `int *p; p = &x;`
- A pointer variable points to a data type (like `int` or `string`) of the same type, and is created with the `*` operator.

### Basic Syntax

```cpp
int x = 10;
int *p;      // Declaration
p = &x;      // Initialization
cout << *p;  // Dereferencing (Accessing the value at the address)
```

**Memory Visualization:**

```mermaid
graph TD
    subgraph Memory
        direction BT
        x_node[("Variable: x <br/> Address: 200 <br/> Value: 10")]
        p_node[("Variable: p <br/> Address: 300 <br/> Value: 200")]
        
        p_node -->|Points to| x_node
    end
    style x_node fill:#f9f,stroke:#333,stroke-width:2px
    style p_node fill:#bbf,stroke:#333,stroke-width:2px
```

### Memory Address (`&` operator)

The `&` operator can also be used to get the memory address of a variable.

```cpp
string food = "Pizza";
cout << &food; // Outputs the memory address, e.g., 0x6dfed4
```

### Declaration

- To declare a pointer, we use the `*` (asterisk) symbol.
- `int* ptr;    // Declaration of an integer pointer`

### Initialization

- Pointers should be initialized with the address of a variable or with the `nullptr` (null pointer) if they are not pointing to anything initially.
- `int x = 10; int* ptr = &x; // Initialization with the address of 'x'`

```cpp
string food = "Pizza";    // A food variable of type string
string* ptr = &food;    // A pointer variable that stores the address of food

// Output the value of food (Pizza)
cout << food << "\n";

// Output the memory address of food (e.g., 0x6dfed4)
cout << &food << "\n";

// Output the memory address of food with the pointer (e.g., 0x6dfed4)
cout << ptr << "\n";
```

### Dereferencing

- To access the value stored at the memory address pointed to by a pointer, we use the `*` operator. This is known as **dereferencing**.
- `int y = *ptr;    // 'y' now holds the value at the memory location pointed by 'ptr'`

```cpp
string food = "Pizza";
string* ptr = &food;

// Reference: Output the memory address of food (e.g., 0x6dfed4)
cout << ptr << "\n";

// Dereference: Output the value of food with the pointer (Pizza)
cout << *ptr << "\n";
```

> **Note:** The `*` sign has two different meanings here:
>
>   - When used in a declaration (`string* ptr`), it creates a pointer variable.
>   - When not used in a declaration (`*ptr`), it acts as a dereference operator.

### Modify Pointer Value

- We can also change the value through the pointer. But this will also change the value of the original variable

```cpp
string food = "Pizza";
string* ptr = &food;

// Change the value of the variable the pointer points to
*ptr = "Hamburger";

// Output the new value of the pointer (Hamburger)
cout << *ptr << "\n";

// Output the new value of the food variable (Hamburger)
cout << food << "\n";
```

### Pointers Example

```cpp
// pointers.cpp

int x = 10;

int* ptr;   // Declaration of an integer pointer
ptr = &x;   // Initialization with the address of 'x'

// We can also initialize as int* ptr = &x;

cout << "x = " << x << endl;        // 10
cout << "&x = " << &x << endl;      // Address of x
cout << "ptr = " << ptr << endl;    // Address of x
cout << "&ptr = " << &ptr << endl;  // Address of ptr
cout << "*ptr = " << *ptr << endl;  // 10

int y = *ptr;   // Dereferencing
cout << "y = " << y << endl;        // 10

string food = "Pizza";
string* ptrFood = &food;

*ptrFood = "Burger";    // Change the value of the pointer
cout << "food = " << food << endl;   // Burger

cout << "sizeof(ptr) = " << sizeof(ptr) << endl;    // 8 on 64-bit, 4 on 32-bit
cout << "sizeof(*ptr) = " << sizeof(*ptr) << endl;    // 4 (size of int datatype)

// Pointer size will remain same irrespective of datatype
char *ptrChar;
cout << "sizeof(ptrChar) = " << sizeof(ptrChar) << endl;    // 8 on 64-bit, 4 on 32-bit
cout << "sizeof(*ptrChar) = " << sizeof(*ptrChar) << endl;    // 1 (size of char datatype)
```

## Size of Pointer

- The size of a pointer depends on the architecture of the system.
- Generally, on 32-bit systems, a pointer is typically 4 bytes, and on 64-bit systems, a pointer is usually 8 bytes.
- This is because the size of a pointer is related to the memory address space of the system. A 32-bit system has a 32-bit address space, and a 64-bit system has a 64-bit address space.
- Therefore, a pointer needs to be large enough to hold an address within that address space.
- We can use the `sizeof` operator to determine the size of a pointer on a particular system.
- `int* ptr; sizeof(ptr);`
- Size of a pointer is independent of its data type.
- `int *p1`; or `float *p2` or `char *p3` all takes 8 bytes in 64-bit compilers or 4 bytes in 32-bit.

## Why Pointers?

- A program can only access code section and stack directly. Pointers help it to access heap section.
- A pointer is in stack but its stored address is in heap. So indirectly it helps us to access heap section.
- Here are some use cases of pointers:
    - To access Heap memory.
    - To access to file using file pointer
    - To access network connections.
    - To access devices: keyboard, mouse, printer, etc

> In Java and C# there are no direct pointers, so we can't access devices through programs, can access only using JVM or through Common Language Runtime (CLR) in C#.
> - Therefore there is no system programming in java and c#

## Heap Memory

- Dynamic memory
- Memory decide at run time not compile time
- Use new, memory created in heap
- Heap memory don't delete automatically until program is over
- Heap vs Stack:

    <img src="images/heap.jpg" alt="Heap" width="500">

**Stack vs Heap Visualization:**

```mermaid
graph LR
    subgraph "Stack (Automatic Memory)"
        main[main function]
        ptr["int *p"]
    end
    
    subgraph "Heap (Dynamic Memory)"
        arr["[ int ][ int ][ int ][ int ][ int ]"]
    end
    
    main -- contains --> ptr
    ptr -- points to --> arr
```

### Dynamic Memory Allocation

- Pointers are also used with dynamic memory allocation operators like `new` and `delete` to allocate and deallocate memory at runtime.

    ```cpp
    int* dynamicPtr = new int;  // Allocating memory for an integer
    *dynamicPtr = 42;           // Assigning a value to the allocated memory
    delete dynamicPtr;          // Deallocating the memory
    ```

### Memory Leak

- We created a memory using `new` and point it to a `pointer ptr`, but then we set `ptr` to `null`, but after that we don't have access to that memory.
- Therefore we need to free the memory (heap) first using `delete` (or `free` in C).

    ```cpp
    delete []p;    // Deallocate array (free the heap memory first)
    p = nullptr;   // Good practice (older code: p = NULL;)
    ```

### Null Pointers

- A pointer pointing to nothing (address 0).
- Pointers can be set to `nullptr` to indicate that they are not currently pointing to a valid memory location.
- `p = NULL;` or `p = nullptr;`
- `int* nullPtr = nullptr;`

#### NULL vs nullptr

- `NULL` is a macro for a null pointer constant (usually `0` or `0L`), so it is really an integer.
- `nullptr` is used specifically for pointers to indicate a null or no-value state. It is considered safer than using `NULL` or `0` for null pointer assignments because it has its own type, `std::nullptr_t`, and can be more type-safe. For example, with overloads `f(int)` and `f(char*)`, `f(NULL)` may call `f(int)`, but `f(nullptr)` always calls `f(char*)`. It was introduced in C++11.

## Arrays, Pointers and Pointer Arithmetic

- We can perform arithmetic operations on pointers.
- It involves moving the pointer to different memory locations based on the size of the data type it points to.
- In most expressions, the name of an array decays (converts) to a pointer to its first element. The array itself is not a pointer: `sizeof(arr)` gives the size of the whole array, not of a pointer.

    ```cpp
    int arr[5] = {1, 2, 3, 4, 5};

    // Here the array name decays to a pointer to its first element.

    int* arrPtr = arr;  // Points to the beginning of the array
    int thirdElement = *(arrPtr + 2);   // Accessing the third element
    ```

- In above example `arrPtr` points to the first element of `arr`.
- Pointer increment will move the pointer depending on the data type of pointer. int is 4 bytes so pointer will move by 4 bytes. if pointer is char type then it will move by 1 byte.
    - `int` is usually 4 bytes. If `p` is an integer pointer (`int *p`), `p++` moves the address forward by 4 bytes.
    - `char` is 1 byte. If `p` is a char pointer, `p++` moves the address forward by 1 byte.
- Pointer Arithmetic operations:

    <img src="images/pointer_arithmetic.jpg" alt="Pointer Arithmetic" width="450">

**Example Calculation:**

```cpp
int A[] = {2, 4, 6, 8, 10};
int *p = A;      // p points to A[0] (Value: 2)
int *q = &A[3];  // q points to A[3] (Value: 8)

// Operations
p++;             // Moves to next index
p--;             // Moves back
p = p + 2;       // Moves forward 2 indices
p = p - 2;       // Moves backward 2 indices
int d = q - p;   // Returns the distance (number of elements) between pointers
```

**Example:**

```cpp
// pointer_arithmetic.cpp

int arr[5] = {0, 1, 2, 3, 4};

int *ptr = arr;
int *ptr2 = &arr[3];

cout << "*ptr = " << *ptr << endl;          // 0
cout << "*ptr2 = " << *ptr2 << endl;        // 3

ptr++;
cout << "*ptr = " << *ptr << endl;          // 1
cout << "*ptr2 = " << *(ptr2 - 2) << endl;  // 1    
cout << "*ptr2 = " << *(--ptr2) << endl;    // 2

// another example:

int arr2[] = {0, 10, 20, 30, 40, 50, 60};

int *ptrArr2 = &arr2[3];  // ptrArr2 will be pointing on 30 at index 3
cout << "ptr[-2] = " << ptrArr2[-2] << endl; //  10 (p[-2] means 2 index backward)
```

### Negative Indexing

```cpp
int A[] = {2, 4, 6, 8, 10, 12};
int *p = &A[3];   // p points to index 3 (Value 8)

cout << p[-2];    
// p[-2] means go 2 integers backward from current p.
// Current: Index 3. Back 2: Index 1.
// A[1] is 4. Result: 4.
```

## Problems with Pointers

### 1. Uninitialized Pointer

- Created a pointer (int *p) and then assign (*p = 2.5) but pointer p is not pointing to any address. This is undefined behavior.

### 2. Memory Leak

- Delete memory before setting pointer to null (explained above in [Memory Leak](#memory-leak)).
- Note: `NULL`, `0` and `nullptr` can all be used to make a null pointer, but `NULL` is just a macro for `0` (or `0L`), an integer. `nullptr` is recommended in modern C++ as it is type-safe (its type is `std::nullptr_t`, which converts only to pointer types).

### 3. Dangling Pointer

- A pointer pointing to a location which is not exist (deleted/deallocated).
- Accessing or dereferencing such a pointer can lead to undefined behavior and potentially serious bugs in our program.

**Dangling Pointer Examples:**

```cpp
int* ptr = new int;     // Allocate dynamic memory

// Assume some operations with ptr

delete ptr;     // Deallocate the memory

// Now, ptr is a dangling pointer because it still holds the address of the deallocated memory
// Accessing or dereferencing the dangling pointer can lead to undefined behavior

cout << *ptr << endl;   // error
```

```cpp
int main() {
    int *p = new int[5];
    // ... code ...
    delete []p; 
    // p is now a Dangling Pointer here
    cout << *p; // Error or garbage value
    return 0;
}
```

- To avoid dangling pointers, we can set the pointer to `nullptr` or `NULL` after deallocating the memory:
- `ptr = nullptr;  // Set the pointer to nullptr after deallocating the memory`

## Smart Pointers (C++11)

* Pointers are used for accessing resources external to the program, like Heap Memory.
* **The Problem:** With standard heap memory, we must manually deallocate it. If we forget, it causes **Memory Leakage**.
* **Solution:** C++ provides smart pointers which automatically manage memory. When the pointer goes out of scope, it automatically deallocates the memory.
* Defined in header: `#include <memory>`

```mermaid
graph TD
    A[Smart Pointers] --> B[unique_ptr]
    A --> C[shared_ptr]
    A --> D[weak_ptr]
    B --> B1[Strict ownership<br>Cannot be shared]
    C --> C1[Reference Counting<br>Shared ownership]
    D --> D1[Not counted in use_count<br>Breaks reference cycles]
```

### 1. unique_ptr

* Instead of `Rectangle *p = new Rectangle(10, 5);`, we write:
    ```cpp
    unique_ptr<Rectangle> p1(new Rectangle(10, 5));
    cout << p1->area();
    ```
* `unique_ptr` takes care of deletion when it goes out of scope.
* Only **one** pointer can point to the object. We cannot share the object with another pointer.
* We can transfer control to another pointer using `std::move`, removing the first pointer.

### 2. shared_ptr

* Syntax:
    ```cpp
    shared_ptr<Rectangle> p1(new Rectangle(10, 5));
    ```
* More than one pointer can point to the same object.
* It maintains a **Reference Counter** (`ref_counter`) to track how many pointers are pointing to the object.
* We can check the count using `p1.use_count()`.

### 3. weak_ptr

* Same as shared pointer, but it **does not add to the reference counter** (`use_count()`). The control block still tracks it separately (the weak count).
* A `weak_ptr` is created from a `shared_ptr`:
    ```cpp
    shared_ptr<Rectangle> p1(new Rectangle(10, 5));
    weak_ptr<Rectangle> p2(p1);
    ```
* It holds a "weak" reference. It does not have a strong hold on the object.
* To use the object, call `p2.lock()`, which gives a `shared_ptr` (empty if the object is already gone). `p2.expired()` tells whether the object has been destroyed.
* **Use Case:** If `shared_ptr`s point to each other in a cycle (circular dependency), their counts never reach 0 and the objects are never freed, which is a memory leak. Making one link a `weak_ptr` breaks the cycle.

See [smart_pointers.cpp](smart_pointers.cpp) for `unique_ptr` with `std::move` and two `shared_ptr` sharing one object.

**Recommendation:** It is suggested to use `unique_ptr` or `shared_ptr` instead of normal pointers to avoid memory leaks. Unlike garbage collection, the cleanup is deterministic: the object is deleted automatically as soon as its owner goes out of scope (RAII). Prefer creating them with `std::make_unique<Rectangle>(10, 5)` (C++14) and `std::make_shared<Rectangle>(10, 5)` instead of `new`.

## Function Pointers

- Pointers can also store the address of a function. See [Functions – Function Pointers](../110-Functions/README.md#function-pointers).

## C/C++ `const` Pointers Cheat Sheet

This often gets confusing. Here is the breakdown.

### Golden Rules

1. **Read Right-to-Left:** Start from the variable name and read backward.
2. **The `*` Divider:**
    - `const` **before** `*` -> **Value** is locked (Read-Only Data).
    - `const` **after** `*` -> **Pointer** is locked (Fixed Address).
3. **`const` Binding Rule:** `const` locks whatever is immediately to its **left** (if nothing is on the left, it locks what is on its **right**).

### Quick Reference Matrix

| Declaration | Read Right-to-Left | Change Value (`*p = 20`) | Change Address (`p = &b`) | Must Initialize? |
| :--- | :--- | :--- | :--- | :--- |
| `const int* p`<br>`int const* p` | Pointer to a `const int` | **No** (Error) | **Yes** | No |
| `int* const p` | `const` pointer to an `int` | **Yes** | **No** (Error) | **Yes** |
| `const int* const p` | `const` pointer to a `const int` | **No** (Error) | **No** (Error) | **Yes** |

### A. Pointer to a Constant (`const int *ptr`)

- **Syntax:** `const int *ptr = &x;`
- **Meaning:** The pointer `ptr` points to `x`. It can read `x`, but it **cannot modify** `x`.
- The pointer treats the data as read-only.
- `int const *ptr = &x;` is the same as `const int *ptr = &x;`.
- **Flexibility:** We *can* make the pointer point to something else (change the address), but we still cannot modify the data it points to.

### B. Constant Pointer (`int *const ptr`)

- **Syntax:** `int *const ptr = &x;`
- **Meaning:** The **data is not constant**, but the **pointer is constant**.
- It **must** be initialized on declaration.
- Once `ptr` points to `x`, we **cannot** change it to point to something else.
- **Flexibility:** The data is not locked; we can modify the value of `x` through the pointer.

### C. Constant Pointer to a Constant (`const int *const ptr`)

- **Syntax:** `const int *const ptr = &x;`
- **Meaning:** Both the pointer and the data are locked.
- It **must** be initialized on declaration.
- You cannot change where the pointer points.
- You cannot modify the data through the pointer.

### Code Snippets & Rules

```cpp
int a = 10, b = 20;

// 1. Pointer to Constant (Data is locked, pointer can move)
const int* p1 = &a;     // Same as: int const* p1 = &a;
// *p1 = 99;            // ERROR: Cannot modify value
p1 = &b;                // OK: Can point elsewhere

// 2. Constant Pointer (Address is locked, data can change)
int* const p2 = &a;     // MUST initialize on declaration
*p2 = 99;               // OK: 'a' becomes 99
// p2 = &b;             // ERROR: Cannot change address

// 3. Constant Pointer to Constant (Both locked)
const int* const p3 = &a;
// *p3 = 99;            // ERROR
// p3 = &b;             // ERROR
```

```mermaid
graph TD
    subgraph A[Pointer to Constant]
    direction TB
    P1["const int * ptr"] -- "Can Change Address" --> D1[("Data (Locked)")]
    style D1 fill:#f9f,stroke:#333,stroke-width:2px
    end

    subgraph B[Constant Pointer]
    direction TB
    P2["int * const ptr"] -. "Cannot Change Address" .-> D2[("Data (Editable)")]
    style P2 fill:#f9f,stroke:#333,stroke-width:2px
    end

    subgraph C[Const Pointer to Const]
    direction TB
    P3["const int * const ptr"] -. "Locked" .-> D3[("Data (Locked)")]
    style P3 fill:#f9f,stroke:#333,stroke-width:2px
    style D3 fill:#f9f,stroke:#333,stroke-width:2px
    end
```

## References

```cpp
int x = 10;
int &y = x; // Reference declaration
```

- Reference is nothing but a alias/nickname of a variable.
- References do **not** consume extra memory (conceptually, they share the memory of the original variable).
- A reference variable is a "reference" to an existing variable, and it is created with the `&` operator.

    ```cpp
    string food = "Pizza";  // food variable
    string &meal = food;    // reference to food, must initialize at that time

    cout << food << "\n";   // Outputs Pizza
    cout << meal << "\n";   // Outputs Pizza
    ```

- If we update data in reference variable `meal`, it will also update actual variable `food` as both are pointing towards the same memory address.

### Rules

1. Declaration of reference variable requires an initializer.

    ```cpp
    string &meal = food;    // correct
    string &meal;           // error
    ```

    - `int &y = x;` (Correct)
    - `int &y;` (Error: not possible)

2. We can't change reference again.
    - `string &meal = food2;`    // this is not possible because it's already initialize as `string &meal = food;`
    - The reference meal can't reference any other value at all now.
    - If `int &y = x;` is done, `y` is locked to `x`.
    - Writing `y = a;` will assign the **value** of `a` to `x` (via `y`), it will not make `y` reference `a`.

**Reference Visualization:**

```mermaid
graph TD
    subgraph Memory
        box[("Variable Address: 200 <br/> Name: x <br/> Alias: y <br/> Value: 10")]
    end
    style box fill:#fff,stroke:#333,stroke-width:2px,stroke-dasharray: 5 5
```

### Reference Example

```cpp
// reference.cpp

string food = "Pizza";
string food2 = "Burger";
string &meal = food;
// &meal = food2;      // error

cout << "&food = " << &food << endl;
cout << "&meal = " << &meal << endl;    // &food and &meal is exactly same

meal = "Cheese";    // this will also update food and both are pointing the same address

cout << "meal = " << meal << endl;      // Cheese
cout << "food = " << food << endl;      // Cheese

// another example:

int x = 10;
int &y = x;     // y is a reference to x, it means x and y are 2 names of same variable
y = x + y;      // y = 10 + 10 = 20. y becomes 20, it means x also becomes 20
cout << "x = " << x << endl;    // 20

// another example:

int var = 50;     // var is a variable
int* ptrVar = &var;    // ptrVar is a pointer variable, pointing to var
int* &ref = ptrVar;    // ref is a reference to a pointer variable, means ref is another name of ptrVar
// ptrVar & ref are 2 names of same pointer
```

### Reference Logic

```cpp
int x = 10;
int &y = x;   // y is alias of x
y = x + y;    // y = 10 + 10 = 20.
cout << x;    // Since y changed to 20, x is also 20.
```

### Reference to a Pointer

```cpp
int x = 10;
int *y = &x;  // y is a pointer to x
int *&z = y;  // z is a reference to the pointer y

// Now, 'y' and 'z' are two names for the SAME pointer variable.
// Changing where z points will change where y points.
```

## lvalue and rvalue (C++11)

- **lvalue:** has a name and an address, and stays after the line ends. Example: `x`, `arr[2]`.
- **rvalue:** a temporary value with no name, gone at the end of the line. Example: `10`, `x + 5`, value returned by a function.
- Easy test: if we can take its address with `&`, it is an lvalue. `&x` works, `&(x + 5)` gives error.

```cpp
int x = 10;     // x is an lvalue, 10 is an rvalue
int y = x + 5;  // x + 5 is an rvalue (a temporary)
```

### lvalue reference vs rvalue reference

- `int &r` is an **lvalue reference**, it can bind to lvalues only.
- `int &&r` is an **rvalue reference**, it can bind to rvalues only.
- `const int &r` is the exception, it can bind to both.

```cpp
int x = 10;
int &r1 = x;         // ok
// int &r2 = 10;     // error, can't bind lvalue reference to rvalue
int &&r3 = 10;       // ok
// int &&r4 = x;     // error, x is an lvalue
const int &r5 = 10;  // ok, const reference can bind to both
```

- An rvalue reference variable has a name, so inside the function it is itself an lvalue.
- Why we need `&&`: the code can know "this is a temporary which will be destroyed, so I can take its data instead of copying it". This is used in [move semantics](../140-Constructors-and-Destructors/README.md#move-constructor-and-move-assignment-c11).

```cpp
void f(int &x)  { cout << "lvalue"; }
void f(int &&x) { cout << "rvalue"; }

int a = 1;
f(a);   // lvalue
f(5);   // rvalue
```

## Code Files

- [pointers.cpp](pointers.cpp) – pointer declaration, initialization, dereferencing, modifying a value through a pointer, and `sizeof` of pointers
- [pointer_arithmetic.cpp](pointer_arithmetic.cpp) – pointer increment/decrement, offsets and negative indexing (`p[-2]`) on arrays
- [reference.cpp](reference.cpp) – references as aliases, updating through a reference, and a reference to a pointer
- [smart_pointers.cpp](smart_pointers.cpp) – `unique_ptr<Rectangle>` with ownership moved by `std::move`, and two `shared_ptr` sharing one object (`use_count()` is 2).


## Sources

- Deep Dive in C++ – my section notes: [Section 9: Pointers](../000-Archived/Deep-Dive-in-CPP/09-Pointers/Section09-Pointers.pdf) · [Section 24: C++11](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf) (smart pointers) · [Section 20: Constants, Preprocessor Directives and Namespaces](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf) (constant pointers)
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)
- C++ Core Guidelines: [GitHub - isocpp/CppCoreGuidelines: The C++ Core Guidelines are a set of tried-and-true guidelines, rules, and best practices about coding in C++](https://github.com/isocpp/CppCoreGuidelines/blob/master/CppCoreGuidelines.md)

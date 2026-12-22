# Constructors and Destructors

A constructor is called automatically when an object is created; a destructor is called automatically when the object is destroyed.

## Why do we need a Constructor?

- It's philosophically wrong when we create rectangle object, its length and breadth were garbage/not define (we set later).
- While creating or buying any rectangle object we also tell what should be its length and breadth
- So we want the length and breadth to be set at the time of construction of that object. So we should have a function which should be automatically called when this object is constructed so that it take these parameters and assign these values.
- A constructor is a function which will be automatically called when the object is constructed.

## What is a Constructor?

- A constructor is a special method that is automatically called when an object of a class is created.
- A constructor is a function which will have the same name as class name.
- The constructor will not have any return type but it will have same name as class name exactly same.

**Example: Constructor with parameters**

```cpp
class Car {
  public:
    string brand;
    string model;
    int year;
    Car(string x, string y, int z) { // Constructor with parameters
      brand = x;
      model = y;
      year = z;
    }
};

int main() {
  // Create Car objects and call the constructor
  Car carObj1("BMW", "X5", 1999);
  Car carObj2("Ford", "Mustang", 1969);

  cout << carObj1.brand << " " << carObj1.model << "\n";
  cout << carObj2.brand << " " << carObj2.model << "\n";
  return 0;
}
```

## Different types of Constructors

1. **Default Constructor**: (Built-in/Compiler provided). If we don't write any, the compiler provides one. It is called automatically when we create an object.
2. **Non-Parameterized Constructor**: (User-defined default).
3. **Parameterized Constructor**.
4. **Copy Constructor**.

**Constructor Examples:**

```cpp
class Rectangle {
private:
    int length;
    int breadth;

public:
    // Non-Parameterized Constructor
    Rectangle() {
        length = 0;
        breadth = 0;
    }

    // Parameterized Constructor
    Rectangle(int l, int b) {
        setLength(l);   // setters (mutators) as shown in Classes and Objects -> Data Hiding
        setBreadth(b);
    }

    // Copy Constructor
    Rectangle(const Rectangle &r) {
        length = r.length;
        breadth = r.breadth;
    }
};
```

### Problem with Copy Constructor (Shallow Copy)

- The problem with the copy constructor is if there is a direct memory allocation done by an object, then the copy constructor may not create a new memory for it; it will point on the same memory.
- We have to be careful with this type of thing.
- The copy constructor made by the compiler copies the pointer, not the memory it points to. This is a **shallow copy**.
- Both objects now use the same memory, so changing one changes the other, and when both are destroyed the same memory is deleted twice (crash).
- The objects `originalBox` and `copiedBox` are on the **stack**. The `int` made by `new` is on the **heap** (see [Heap Memory](../090-Pointers-and-References/README.md#heap-memory)). Shallow copy copies only the pointer, so both point to one block.

```
Shallow copy:

STACK                          HEAP
originalBox [ data ] ──────┐
                           ├────► [ 10 ]   (one block, shared)
copiedBox   [ data ] ──────┘
```

### Deep Copy Constructor

- We need to copy everything.
- Our copy constructor should create new memory and point to it, instead of just pointing to the memory of the object that passed.

```cpp
class Box {
public:
    int *data;
    Box(int v) { data = new int(v); }
    Box(const Box &other) { data = new int(*other.data); }   // new memory, copy the value
    ~Box() { delete data; }
};
```

```
Deep copy:

STACK                          HEAP
originalBox [ data ] ─────────► [ 10 ]
copiedBox   [ data ] ─────────► [ 10 ]   (own block each)
```

### Copy Assignment

- Constructor is for a **new** object. Assignment is for an object that **already exists**, so it already owns memory.

```cpp
Box originalBox(10);
Box copiedBox = originalBox;     // copiedBox is new            -> copy constructor
Box copyTargetBox(5);
copyTargetBox = originalBox;     // copyTargetBox already exists -> copy assignment
```

- In copy assignment we must free the old memory first, otherwise it leaks.

```cpp
Box& operator=(const Box &other) {
    if (this != &other) {             // guard for originalBox = originalBox
        delete data;                  // free our old memory
        data = new int(*other.data);  // new memory, copy the value
    }
    return *this;                     // so that boxOne = boxTwo = originalBox works
}
```

```
copyTargetBox = originalBox;
Before:  copyTargetBox.data ──► [ 5 ]    originalBox.data ──► [ 10 ]
After:   copyTargetBox.data ──► [ 10 ]   originalBox.data ──► [ 10 ]   ([ 5 ] is freed)
```

**Why `Box&` and not `Box`?**

- `operator=` returns the object itself (`*this`) by reference.
- If it returned `Box` by value, every `copyTargetBox = originalBox;` would make one extra copy (copy constructor runs), even if we ignore the result.
- With `Box&`, chaining `boxOne = boxTwo = originalBox;` works, same as `int`.
- Constructors have no return type, so this is only for `operator=`.

## Move Constructor and Move Assignment (C++11)

- Copying a big object makes a full new copy of its data. If the source is a temporary object, that copy is wasted, because the temporary is destroyed right after.
- **Move:** take the pointer of the temporary object instead of copying the data, and leave the old object empty (`nullptr`). Only 2 pointers change, so it is fast.
- **Move semantics** is the name of this idea. Move constructor and move assignment are the 2 functions that do it.
- Move constructor is for a new object. Move assignment is for an existing object, so it frees its old memory first (same as copy assignment).
- Don't make them `const`, because we change `other`.
- It uses an rvalue reference `&&` (see [lvalue and rvalue](../090-Pointers-and-References/README.md#lvalue-and-rvalue-c11)).

```cpp
// Move Constructor (add to the Box class above)
Box(Box &&other) noexcept {
    data = other.data;       // take the pointer
    other.data = nullptr;    // leave the old object empty
}

// Move Assignment
Box& operator=(Box &&other) noexcept {
    if (this != &other) {
        delete data;             // free what we own now
        data = other.data;
        other.data = nullptr;
    }
    return *this;
}
```

```
Before move:   other.data ──► [ 10 ]      data = ?
After move:    other.data = nullptr       data ──► [ 10 ]   (same block, nothing copied)
```

### std::move

- `std::move` does not move anything. It only converts an lvalue into an rvalue, so the move constructor gets called.
- After `std::move(originalBox)`, don't use `originalBox` again (it is empty), except to assign it a new value.

```cpp
Box originalBox(10);
Box copiedBox = originalBox;              // copy (originalBox is an lvalue)
Box movedBox = std::move(originalBox);    // move (originalBox is empty now)
```

- Compiler already moves for us when we return a local object or pass a temporary, like `return Box(5);`.

### Why noexcept?

- `noexcept` is a promise that the function will not throw an exception.
- A move only copies a pointer and sets another to `nullptr`, there is no `new`, so it can't fail. Copy constructor does `new` (can throw), so it is not `noexcept`.
- When a `vector` grows, it carries all elements to a new bigger block.
    - Copy: if something throws halfway, old elements are still safe, so it can just throw the new block away.
    - Move: if it throws halfway, some old elements are already emptied and can't be restored.
- So `vector` moves the elements only if our move constructor is `noexcept`, otherwise it copies them (slow, and no warning).
- If a `noexcept` function throws anyway, the program ends (`std::terminate`).

### Which one runs

```cpp
Box originalBox(10);
Box copiedBox = originalBox;                // copy constructor
Box copyTargetBox(1);
copyTargetBox = originalBox;                // copy assignment
Box movedBox = std::move(originalBox);      // move constructor
Box moveTargetBox(2);
moveTargetBox = std::move(copiedBox);       // move assignment
```

| | New object | Existing object |
|---|---|---|
| **Source is an lvalue (has a name)** | copy constructor | copy assignment |
| **Source is an rvalue (temporary or `std::move`)** | move constructor | move assignment |

## Rule of 0, 3 and 5

- A class that owns a resource (like heap memory) needs 5 special functions: destructor, copy constructor, copy assignment, move constructor, move assignment.
- These rules say which of them we must write.

### Rule of 3

- If we write any one of **destructor, copy constructor, copy assignment**, we almost certainly need all three.
- Reason: all three deal with the same memory. Destructor frees it, so copy must make new memory (deep copy), in constructor and in assignment too.
- If we write only a destructor, the compiler's copy is shallow, and both objects delete the same memory (crash).

### Rule of 5 (C++11)

- Rule of 3 + **move constructor** + **move assignment**.
- The class works with only 3, but it copies even temporaries (slow). The 2 move functions make it fast.
- The compiler does not create them for us if we write a destructor or a copy function, so everything silently copies.
- If we write a move function, the compiler deletes the copy functions, so we must write them.
- So write all 5 together, don't mix.

### Rule of 0

- Best: write **none** of the 5. Don't own raw memory, let the members manage themselves.
- `vector`, `string`, `unique_ptr` already follow the rule of 5, so the compiler's copy, move and destructor are correct.

```cpp
class Box {
    std::vector<int> data;      // vector owns the memory
public:
    Box(int v) : data{v} {}
    // no destructor, copy or move written, all correct
};
```

| Rule | We write | When |
|---|---|---|
| **0** | nothing | Members manage themselves (`vector`, `string`, `unique_ptr`). Use this by default. |
| **3** | destructor, copy constructor, copy assignment | Class owns a raw resource, code before C++11 |
| **5** | those 3 + move constructor, move assignment | Class owns a raw resource and we want speed |

- `= default` asks the compiler to make the normal one. `= delete` says it can't be used, e.g. `Box(const Box &) = delete;` means the class can't be copied (like `unique_ptr`).

## C++11: In-Class Initializer & Delegation of Constructors

Both of these are **C++11 features** (see the [Modern C++](../240-Modern-CPP/README.md) index for all C++11 features).

### In-Class Initializer

- In C++11, direct initialization of variables inside the class definition is allowed.

```cpp
class Test {
    int x = 10; // Allowed in C++11
    int y = 20;
};
```

### Delegation of Constructors

- We can allow a non-parameterized constructor to call a parameterized constructor.
- One constructor can call another constructor within the same class.

```cpp
class Test {
    int x, y;
public:
    Test(int a, int b) { x = a; y = b; }

    // Delegation: Calling the parametrized constructor
    Test() : Test(1, 1) { } 
};
```

## Destructor

- We know whenever we create an object of a class, a constructor will be called.
- We can write a similar thing like a constructor; the only difference is the tilde `~` symbol is used before the function name.
- **Constructor:** `Test() { ... }`
- **Destructor:** `~Test() { ... }` // This function is called when the object is destroyed.

### Basic Example

So, the constructor is called when the object is created. The destructor is called when the object is destroyed.

```cpp
class Test {
public:
    Test() {
        cout << "Test created";
    }

    ~Test() {
        cout << "Test destroyed";
    }
};

int main() {
    // Constructor is called here
    Test *p = new Test(); 
    
    // ...
    
    // When we call delete p, it means destructor is called
    delete p; 
}
```

### Use Case: Resource Management

- **Constructor:** Used for initialization purposes. It is also used for allocating resources.
- **Destructor:** Used for deallocating resources, releasing the resources (like closing files or freeing memory).

**Example of Resource Management:**
In the example below, the constructor is used for acquiring resources (memory allocation, file opening) and the destructor is used for releasing them.

```cpp
class Test {
    int *p;
    ifstream fin;

public:
    Test() {
        p = new int[10];      // Allocating memory
        fin.open("my.txt");   // Opening file
    }

    ~Test() {
        delete [] p;          // Releasing memory
        fin.close();          // Closing file
    }
};
```

> **Note:** We can have multiple constructors (Overloading), but we **cannot** have multiple destructors.

### Complete Flow Example

```cpp
class Demo {
public:
    Demo() {
        cout << "Constructor is called\n";
    }
    
    ~Demo() {
        cout << "Destructor is called\n";
    }
};

void fun() {
    Demo d; // Local object, destroyed when fun() ends
}

int main() {
    fun();

    Demo *p = new Demo(); // Dynamic object
    cout << "Destructor still not called\n";
    cout << "Need to delete the memory\n";
    
    delete p; // Explicit deletion triggers destructor
    cout << "Now destructor was called\n";
    
    return 0;
}
```

## Constructors and Destructors in Inheritance

How are constructors and destructors called when we create an object of a Derived class?

`Derived d;`

1. **Calling of Constructor (Top to Bottom):**
    - Base Constructor
    - Derived Constructor
2. **Calling of Destructor (Bottom to Top):**
    - Derived Destructor
    - Base Destructor

```mermaid
graph TD
    subgraph Construction [Construction Order]
    direction TB
    C1[Base Constructor] --> C2[Derived Constructor]
    end

    subgraph Destruction [Destruction Order]
    direction TB
    D1[Derived Destructor] --> D2[Base Destructor]
    end

    style C1 fill:#e1f5fe,stroke:#01579b
    style C2 fill:#e1f5fe,stroke:#01579b
    style D1 fill:#ffebee,stroke:#b71c1c
    style D2 fill:#ffebee,stroke:#b71c1c
```

How to call a parameterized Base constructor from a Derived class is in [Inheritance → Constructors in Inheritance](../160-Inheritance/README.md#constructors-in-inheritance).

## Virtual Destructor

**Scenario:**

```cpp
Base *p = new Derived();
// ...
delete p;
```

- In C++, functions are called depending on the pointer type, not the object type (static binding).
- If the Base destructor is not `virtual`, deleting a Derived object through a `Base*` is **undefined behavior**.
- The C++ compiler thinks the object is of the Base class because we are using a Base pointer.
- The usual symptom is that, when we call `delete p`, only the Base Destructor is executed. This causes a memory leak if the Derived class allocated resources.

**Solution:**
We want it to work normally: first the destructor of Derived, then Base. To achieve this, we have to write `virtual` before the base class destructor.

```cpp
virtual ~Base() { ... }
```

### Virtual Destructor Example Code

```cpp
class Base {
public:
    Base() {
        cout << "Base Constructor is called\n";
    }
    
    // Virtual keyword ensures Derived destructor is called first
    virtual ~Base() {
        cout << "Base Destructor is called\n";
    }
};

class Derived : public Base {
public:
    Derived() {
        cout << "Derived Constructor is called\n";
    }
    
    ~Derived() {
        cout << "Derived Destructor is called\n";
    }
};

int main() {
    Base *p = new Derived();
    delete p;
    return 0;
}
```

- It is useful for **runtime polymorphism** (see [Polymorphism](../170-Polymorphism/README.md)).

## Summary Points

- **Destructor:** A special function that is called to free the resources acquired by the object.
- **When is a destructor called?** Just before the end of the object's life.
- **Multilevel Inheritance Sequence:** If Class C inherits Class B, and Class B inherits Class A (`A -> B -> C`). If an object of Class C is destroyed, the sequence is:
    1. `~C()`
    2. `~B()`
    3. `~A()`
- **Global Object Destructor:** When is the destructor of a global object called?
    - Just before the end of the program.

## Code Files

- [without_constructor.cpp](without_constructor.cpp) – `Rectangle` with private data, setters/getters, `area()` and `perimeter()` but no user-defined constructor, so `length`/`breadth` stay uninitialized and `area()` prints a garbage value (why we need constructors)
- [constructors.cpp](constructors.cpp) – `Rectangle` with one constructor using default arguments `Rectangle(int l = 1, int b = 1)` (replacing the commented-out non-parameterized + parameterized pair), a copy constructor (`r4` copies `r2`), setters/getters, `perimeter()` and a destructor
- [destructor.cpp](destructor.cpp) – `Demo` class: a local object is destroyed when `fun()` ends; a heap object is destroyed only when `delete p` is called.
- [shallow_deep_copy.cpp](shallow_deep_copy.cpp) – `Box` owns an `int` on the heap; the copy constructor makes a deep copy, so changing `b` does not change `a`
- [copy_and_move.cpp](copy_and_move.cpp) – `Box` with constructor, copy constructor, copy assignment, move constructor, move assignment and destructor, each printing its name; the 4 calls from the table, and `std::move` leaves the source with `nullptr`
- [virtual_destructor.cpp](virtual_destructor.cpp) – `Base` with a `virtual` destructor and `Derived`; shows the construction/destruction order for a local `Derived` object and for `delete` through a `Base*`.

## Sources

- Deep Dive in C++ – my section notes: [Section 12: Introduction to OOPS](../000-Archived/Deep-Dive-in-CPP/12-Introduction-to-OOPS/Section12-Introduction-to-OOPS.pdf) · [Section 21: Destructor and Virtual Destructors](../000-Archived/Deep-Dive-in-CPP/21-Destructor-and-Virtual-Destructors/Section21-Destructor-and-Virtual-Destructors.pdf) · [Section 24: C++ 11](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf)
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)

# Constructors and Destructors

A constructor is called automatically when an object is created; a destructor is called automatically when the object is destroyed.

## Why do we need a Constructor?

- It's philosophically wrong when we create a rectangle object and its length and breadth are garbage/undefined (and we set them later).
- While creating or buying any rectangle object, we also tell what should be its length and breadth.
- So we want the length and breadth to be set at the time of construction of that object. So we should have a function which should be automatically called when this object is constructed, so that it takes these parameters and assigns these values.
- A constructor is a function which will be automatically called when the object is constructed.

## What is a Constructor?

- A constructor is a special method/function that is automatically called when an object of a class is created.
- A constructor is a function which will have the **same name as the class name** (exactly the same).
- The constructor will not have any return type.

**Example: Constructor with parameters (W3Schools style):**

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
    Rectangle(Rectangle &r) {
        length = r.length;
        breadth = r.breadth;
    }
};
```

### Problem with Copy Constructor (Shallow Copy)

- The problem with the copy constructor is if there is a direct memory allocation done by an object, then the copy constructor may not create a new memory for it; it will point on the same memory.
- We have to be careful with this type of thing.

### Deep Copy Constructor

- We need to copy everything.
- Our copy constructor should create new memory and point to it, instead of just pointing to the memory of the object that passed.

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
- Since the pointer is of the **Base** class, only the **Base class destructor** will be called.
- The C++ compiler thinks the object is of the Base class because we are using a Base pointer.
- So, when we call `delete p`, only the Base Destructor is executed. This causes a memory leak if the Derived class allocated resources.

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

- [constructor.cpp](code/constructor.cpp) – `Rectangle` with private data, setters/getters, `area()` and a perimeter function (named `parameter()`) but no user-defined constructor, so the compiler-provided default constructor leaves `length`/`breadth` uninitialized (why we need constructors).
- [Constructor_main.cpp](code/Constructor_main.cpp) – `Rectangle` with one constructor using default arguments `Rectangle(int l = 1, int b = 1)` (replacing the commented-out non-parameterized + parameterized pair), a copy constructor, setters/getters, a member function and a destructor defined outside the class.
- [Destructor.cpp](code/Destructor.cpp) – `Demo` class: a local object is destroyed when `fun()` ends; a heap object is destroyed only when `delete p` is called.
- [VirtualDestructor.cpp](code/VirtualDestructor.cpp) – `Base` with a `virtual` destructor and `Derived`; shows the construction/destruction order for a local `Derived` object and for `delete` through a `Base*`.

## Related Topics

- [Classes and Objects](../130-OOPS-Classes-and-Objects/README.md) – classes, data hiding (setters/getters), types of functions in a class, `this` pointer
- [Inheritance](../160-Inheritance/README.md) – constructors in inheritance, calling a parameterized base constructor
- [Polymorphism](../170-Polymorphism/README.md) – virtual functions and runtime polymorphism
- [Modern C++](../240-Modern-CPP/README.md) – index of the other C++11 features (auto, final, lambdas, smart pointers, ellipses)
- [Interview Questions](../900-Interview-Questions/README.md) – "Constructor and Destructor Calling Order", "Copy Constructor", "Fixing Memory Leaks"

## Sources

- Deep Dive in C++ (Udemy) – Section 12: Introduction to OOPS ([PDF notes](../000-Archived/Deep-Dive-in-CPP/12-Introduction-to-OOPS/Section12-Introduction-to-OOPS.pdf))
- Deep Dive in C++ (Udemy) – Section 21: Destructor and Virtual Destructors ([PDF notes](../000-Archived/Deep-Dive-in-CPP/21-Destructor-and-Virtual-Destructors/Section21-Destructor-and-Virtual-Destructors.pdf))
- Deep Dive in C++ (Udemy) – Section 24: C++ 11 ([PDF notes](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf))
- W3Schools C++ Tutorial (personal summary) – <https://www.w3schools.com/cpp/>

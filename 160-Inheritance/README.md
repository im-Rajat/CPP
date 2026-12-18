# Inheritance

**Inheritance** allows a class to inherit attributes and methods from another class.

## Inheritance Definition

- **Acquiring the features of an existing class into a new class**, that is deriving a class from an existing class.
- It is the procedure of borrowing the features of an existing class into a new class.
- **`derived class`** (child) - the class that inherits from another class.
- **`base class`** (parent) - the class being inherited from.
- To inherit from a class, use the `:` symbol.
- **Syntax:**

    ```cpp
    class Base {
        // Base class members
    };

    class Derived : public Base {
        // Derived class members
    };
    ```

- **Note:** The private members of the base class are not accessible inside the derived class directly; we need to use setters and getters.

**Example (W3Schools style):**

```cpp
// Base class
class Vehicle {
  public:
    string brand = "Ford";
    void honk() {
      cout << "Tuut, tuut! \n" ;
    }
};

// Derived class
class Car: public Vehicle {
  public:
    string model = "Mustang";
};

int main() {
  Car myCar;
  myCar.honk();
  cout << myCar.brand + " " + myCar.model;
  return 0;
}
```

## Constructors in Inheritance

When we create an object of a derived class:

1. The **default constructor of the Base (Parent) class** is executed **first**.
2. Then, the **Derived (Child) class constructor** is executed **second**.

- **Logic:** The constructors are called from Derived to Base, but the **execution** order is from Base to Derived.
- Destructors run in the reverse order (Derived first, then Base) – see [Constructors and Destructors in Inheritance](../140-Constructors-and-Destructors/README.md#constructors-and-destructors-in-inheritance).

### Example

```cpp
class Base {
public:
    Base() { cout << "Base Created" << endl; }
};

class Derived : public Base {
public:
    Derived() { cout << "Derived Created" << endl; }
};

int main() {
    Derived d; 
    // Output:
    // Base Created
    // Derived Created
}
```

### Parametrized Constructors

By default, the non-parameterized (default) constructor of the Base class is called. If we want to call a **parameterized constructor** of the Base class (or if the Parent class has only a parameterized constructor), the Child class must explicitly call it from the Derived class's initializer list.

**Syntax:**

```cpp
class Base {
public:
    Base(int x) { 
        // Code... 
    }
};

class Derived : public Base {
public:
    // Syntax to call Base constructor
    Derived(int a, int b) : Base(a) { // Passing 'a' to Base constructor
        // Use 'b' here
        // Derived class constructor code...
    }
};
```

## Is-A vs Has-A Relationship

### Is-A Relationship (Inheritance)

- **Example:** A `Cuboid` inherits from `Rectangle`. A Cuboid **is a** Rectangle (with added depth).
- **Mechanism:** Achieved via Inheritance (`: public Base`).

### Has-A Relationship (Composition/Aggregation)

- **Example:** A `Table` class has a member object of type `Rectangle` (representing the table top). A Table **has a** Rectangle.
- **Mechanism:** Achieved by creating an object of one class inside another.

**Visual Representation:**

```mermaid
classDiagram
    %% Is-A Relationship
    class Rectangle
    class Cuboid
    Cuboid --|> Rectangle : Is-A (Inheritance)

    %% Has-A Relationship
    class Table
    class RectanglePart
    Table *-- RectanglePart : Has-A (Composition)

```

**Summary of Usage:**

1. **Inherit:** Derive a child class (Is-A).
2. **Object:** Create an object within a class (Has-A).

## Access Specifiers

A class can have three types of members:

1. **Public**
2. **Private**
3. **Protected**

### Accessibility Matrix

| Access Specifier | Accessible Inside Same Class? | Accessible in Derived Class? | Accessible on Object (Main)? |
| --- | --- | --- | --- |
| **Private** | Yes | No | No |
| **Protected** | Yes | Yes | No |
| **Public** | Yes | Yes | Yes |

- **Philosophy:**
    - **Private:** Strictly internal.
    - **Protected:** Family secrets (accessible to children, but not outsiders).
    - **Public:** Open to everyone.

## Types of Inheritance

There are several ways classes can inherit from one another.

```mermaid
classDiagram
    %% Simple Inheritance
    class A_Simple
    class B_Simple
    B_Simple --|> A_Simple : Single

    %% Multilevel Inheritance
    class A_Multi
    class B_Multi
    class C_Multi
    B_Multi --|> A_Multi
    C_Multi --|> B_Multi : Multilevel

    %% Hierarchical Inheritance
    class Parent
    class Child1
    class Child2
    Child1 --|> Parent
    Child2 --|> Parent : Hierarchical

    %% Multiple Inheritance
    class X
    class Y
    class Z
    Z --|> X
    Z --|> Y : Multiple (C++ only)
```

1. **Single Inheritance:** A derived from B.
2. **Hierarchical Inheritance:** Multiple classes derived from one base.
3. **Multilevel Inheritance:** A derives B, B derives C. A class is derived from a class which is also derived from another class (e.g., Grandchild -> Child -> Parent).
4. **Multiple Inheritance:** A class is derived from / inherits from more than one base class (e.g., C derives from A and B). *Note: Not possible in Java.*
5. **Hybrid Inheritance:** A combination of the above (e.g., mixing Hierarchical and Multiple).

## Multipath Inheritance & Virtual Base Classes

### The Diamond Problem (Multipath Inheritance)

If a class `D` derives from `B` and `C`, and both `B` and `C` derive from `A`, then `D` inherits two copies of `A`.

- If there is a function in class `A`, it is available in class `D` via two paths (Path B and Path C).
- This causes **ambiguity**.

```mermaid
graph TD
    A[Class A] --> B[Class B]
    A --> C[Class C]
    B --> D[Class D]
    C --> D
    style D fill:#f96,stroke:#333,stroke-width:2px,stroke-dasharray: 5 5
```

### Solution: Virtual Base Classes

- **Virtual Base Classes** are used to remove the ambiguity.
- By declaring the inheritance as `virtual`, only one copy of the base class (`A`) is maintained.

**Syntax:**

```cpp
class B : virtual public A { ... };
class C : virtual public A { ... };
class D : public B, public C { ... };
```

## Ways of Inheritance (Public, Protected, Private)

There are three modes to derive a class. The mode determines the visibility of the base class members in the derived class.

- **Public Inheritance:** `class Child : public Parent`
- **Protected Inheritance:** `class Child : protected Parent`
- **Private Inheritance:** `class Child : private Parent` (Default if not specified)

### Effect on Members in Derived Class

| Base Class Member | Inherited as **Public** | Inherited as **Protected** | Inherited as **Private** |
| --- | --- | --- | --- |
| **Public** | Public | Protected | Private |
| **Protected** | Protected | Protected | Private |
| **Private** | *Not Accessible* | *Not Accessible* | *Not Accessible* |

- **Note:** In C++, we can restrict access down the hierarchy. This flexibility is generally not available in other languages like Java (which only supports public inheritance logic).

## Generalization vs Specialization

### Specialization (Top-Down)

- Something already exists (Base), and we derive a new class to add specific features.
- **Example:** `Rectangle` exists -> derive `Cuboid` (adds height).
- **Purpose:** To share existing features with a child class.
- **Direction:** Top-Down approach.

### Generalization (Bottom-Up)

- We have specific classes (e.g., `Rectangle`, `Circle`) and we group them under a common logical term (e.g., `Shape`).
- `Shape` is a general term; it doesn't physically exist (abstract).
- **Example:** Innova, Swift, Ferrari -> generalized as `Car`.
- **Purpose:** To group classes together and achieve **Polymorphism**.
- **Direction:** Bottom-Up approach.

```mermaid
graph TD
    subgraph Specialization [Specialization: Top-Down]
    Rec[Rectangle] -->|Adds features| Cub[Cuboid]
    end

    subgraph Generalization [Generalization: Bottom-Up]
    R[Rectangle] -->|Grouped into| S[Shape]
    C[Circle] -->|Grouped into| S
    end
```

### Summary of Purposes

1. **Inheritance for Specialization:** Share code/features.
2. **Inheritance for Generalization:** Achieve Polymorphism.

*Note: Constructors can be declared as private, which restricts object creation (Singleton Pattern).*

## Base Class Pointer and Derived Class Object

### 1. Concept: Base Pointer to Derived Object

We can have a **Base Class Pointer** pointing to a **Derived Class Object**.

- **Rule:** When a base class pointer holds a derived class object, we can **only call functions present in the base class**.
- **Restriction:** We **cannot** call functions that are defined exclusively in the derived class.
- **Reasoning:** The pointer is of type `Base`. The compiler determines accessible members based on the pointer type, not the object type at runtime (unless virtual functions are used, though that is a separate topic – see [Polymorphism](../170-Polymorphism/README.md)).

#### Visual Representation

The following diagram illustrates the accessibility of functions:

```mermaid
classDiagram
    class Base {
        +void func1()
        +void func2()
        +void func3()
    }
    class Derived {
        +void func4()
        +void func5()
    }
    
    Base <|-- Derived : Inherits from

    note for Base "Code: Base *p = new Derived();"
    note for Base "p->func1();  ✅ OK (In Base)\np->func2();  ✅ OK (In Base)\np->func4();  ❌ Error (Not in Base)"
```

### 2. Inverse Case: Derived Pointer to Base Object

What if the pointer is of the **Derived** class and we try to assign an object of the **Base** class?

- **Result:** It is **NOT possible**.
- **Reason:** A `Derived` pointer expects to see all the features of the Derived class. A `Base` object does not have the extra features (like `func4` or `func5`), so assigning it would lead to undefined behavior when accessing those missing members.

```cpp
Derived *p;
p = new Base(); // ❌ Error: Cannot assign Base object to Derived pointer
```

### 3. Real World Analogy: The Car

Think of a **Basic Car** and an **Advanced Car** (where Advanced Car inherits from Basic Car).

- **Inheritance:** The Advanced Car has all the features of a Basic Car, plus extra features.
- **Logic:**
    - You **can** call an Advanced Car a "Basic Car" (because it has all basic features).
    - You **cannot** call a Basic Car an "Advanced Car" (because it lacks the advanced features).
- **In Code:** The methods of the Advanced Car are not present in the Basic Car. Therefore, a pointer to a "Basic Car" cannot access the exclusive methods of the "Advanced Car," even if it is actually looking at one.

### 4. Code Example

```cpp
class Base {
public:
    void func1() { }
    void func2() { }
};

class Derived : public Base {
public:
    void func4() { }
    void func5() { }
};

int main() {
    Derived d;
    
    // Base pointer pointing to Derived object
    // This is valid because Derived IS A Base
    Base *ptr = &d;      // Stack allocation example
    // Or: Base *ptr = new Derived(); // Heap allocation example

    // Function Calls
    ptr->func1();        // ✅ Valid: func1 is in Base
    ptr->func2();        // ✅ Valid: func2 is in Base
    
    // ptr->func4();     // ❌ Error: func4 is not in Base class

    // Inverse Case (Invalid)
    Base b;
    // Derived *ptr2 = &b; // ❌ Error: Cannot point Derived pointer to Base object
    
    return 0;
}
```

## The `final` Keyword (C++11)

* One usage of `final` is to restrict inheritance.
* If we declare a class as `final` then it can't be inherited.
* **Virtual Functions:** Only virtual functions can be marked as `final`.
* The `final` function of a parent class cannot be overridden in the child class.

```mermaid
classDiagram
    note "Concept of Final Keyword"
    class Parent {
        virtual void show() final
    }
    class Child {
        void show() -- Cannot Override
    }
    Parent <|-- Child : Inheritance
```

* **Summary:** `final` keyword is used in C++ for restricting inheritance as well as restricting overriding of functions.
* **Comparison:** Same feature is available in Java also. The only difference is the `final` keyword is used *before* the return type of a function in Java, whereas in C++ it is written *after* the name of a function or after the parameter list.

## Code Files

- [ClassPointer.cpp](code/ClassPointer.cpp) – a `Base*` pointing to a `Derived` object can call only `Base` functions (`ptr->func2()` is commented out as an error); a `Derived*` to a `Base` object is invalid (commented out); heap objects with `new Derived` and `new Derived()`.

## Related Topics

- [Classes and Objects](../130-OOPS-Classes-and-Objects/README.md) – classes, access specifiers basics, getters/setters
- [Constructors and Destructors](../140-Constructors-and-Destructors/README.md) – constructor/destructor order in inheritance, virtual destructors
- [Polymorphism](../170-Polymorphism/README.md) – function overriding, virtual functions, abstract classes
- [Interview Questions](../900-Interview-Questions/README.md) – "Inheritance", "Constructor and Destructor Calling Order"

## Sources

- Deep Dive in C++ (Udemy) – Section 14: Inheritance ([PDF notes](../000-Archived/Deep-Dive-in-CPP/14-Inheritance/Section14-Inheritance.pdf))
- Deep Dive in C++ (Udemy) – Section 15: Base Class Pointer Derived Class Object ([PDF notes](../000-Archived/Deep-Dive-in-CPP/15-Base-Class-Pointer-Derived-Class-Object/Section15-Base-Class-Pointer-Derived-Class-Object.pdf))
- Deep Dive in C++ (Udemy) – Section 27: Miscellaneous #2 – Constructor in Inheritance ([PDF notes](../000-Archived/Deep-Dive-in-CPP/27-Miscellaneous-2/Section27-Miscellaneous-2.pdf))
- W3Schools C++ Tutorial (personal summary) – <https://www.w3schools.com/cpp/>
- Deep Dive in C++ (Udemy) – Section 24: C++11 ([PDF notes](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf)) – `final`

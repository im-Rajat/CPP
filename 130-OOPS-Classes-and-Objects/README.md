# Introduction to OOPS (Object-Oriented Programming): Classes and Objects

OOP stands for **Object-Oriented Programming**. It is about creating objects that contain both data and functions.

## What is Object-Oriented Programming?

- Object-oriented programming (OOP) is a programming paradigm that uses objects and classes for organizing code.
- Procedural programming is about writing procedures or functions that perform operations on the data, while object-oriented programming is about creating objects that contain both data and functions.
- Object-oriented programming has several advantages over procedural programming:
    - OOP provides a clear structure for the programs.
    - OOP helps to keep the C++ code DRY "Don't Repeat Yourself", and makes the code easier to maintain, modify and debug.
    - OOP makes it possible to create full reusable applications with less code and shorter development time.
    - It allows developers to work on large projects by breaking them down into smaller, manageable parts.

## Principles of Object Orientation

- Abstraction
- Encapsulation/Data Hiding
- Inheritance
- Polymorphism

### Abstraction

- When we don't know the internal details, that is nothing but abstraction.
- We just need names of functions; we don't see the implementation of functions as well as data (data is hidden).
- We only know function details when we are writing them, not when we are using them.
- **Example:** Without knowing how the `printf` is working we have used it many times, so that is abstraction for us.
- Classes help us achieve abstraction.

### Encapsulation

- We hide the data and make the functions visible, and we put things together at one place.
- Data and functions are together; a **Class** helps keep the data and the functions together. That is encapsulation.
- Encapsulation means ensuring that "sensitive" data is hidden from users. This is achieved by declaring class attributes as `private`. Public `get` and `set` methods are provided to access and modify the private members.
- Along with this, in classes, we make data as **private**. This is not for security; it's for avoiding mishandling.
- We make it private and functions public. We hide the data and show functions.
- **Data hiding** comes as a part of encapsulation (see [Data Hiding](#data-hiding-getters-and-setters) below).

> Just like Abstraction and Encapsulation are interrelated, Inheritance and Polymorphism are also interrelated.

### Inheritance

- Suppose I want another class in which I want all these features plus extra features. I should be able to inherit, borrow all these features from an existing class. This is inheritance.
- Full details: [Inheritance](../160-Inheritance/README.md).

```mermaid
classDiagram
    class BaseClass {
        +ExistingFeatures
    }
    class DerivedClass {
        +ExtraFeatures
    }
    BaseClass <|-- DerivedClass : Inherits
```

### Polymorphism

- We can define polymorphism as the ability of a message to be displayed in more than one form.
- A real-life example: A person at the same time can have different characteristics. Like a man at the same time is a father, a husband, an employee.
- **Example:** If we want to learn driving, we will learn to drive a "car", not specifically a BMW or Suzuki or Toyota. If we learn one, we can drive all cars.
- The way it runs is different, the way it drives is different. That's polymorphism.
- With the help of inheritance, we achieve polymorphism.
- Full details: [Polymorphism](../170-Polymorphism/README.md).

## Classes and Objects

- Classes and objects are the two main aspects of object-oriented programming.
- Class is basically a classification. Students, employees, cars, etc., are all classifications or a class.
- Classification is based on some criteria/property or the common things that we find in them.
- **Class:** A class is a user-defined data type that encapsulates data and functions into a single unit. It serves as a template/blueprint/definition/design for creating objects.
- **Object:** An object is an instance of a class. It represents a real-world entity and encapsulates data and functions.
- **Class** is a template for objects, and an **object** is an instance of a class.
- Example:
    - A Fruit is a class and Apple, Banana, Mango are objects.
    - A Car is a class and Volvo, Audi, Tata are objects.
- When the individual objects are created, they inherit all the variables (attributes) and functions (methods) from the class.
- Our class will contain data and functions. Data is called as **property** and function is called as **behavior**.
- Defining a class is different from creating its object and using it.
- Classes are used for defining user-defined data types so that we can declare the variables of that class type.
- Functions will not occupy any memory space; only data members occupy memory.
- Whatever we write inside the class, by default, it becomes **private**.
- Dot operator (`.`) is used for accessing members of an object; we can access data members as well as member functions.

### Create a Class

- The `class` keyword is used to create a class.
- The `public`, `private` or `protected` keyword is an access specifier, which specifies whether members (attributes and methods) of the class are accessible or not from outside the class.
- Inside the class, we define attributes (data members) and methods (functions) which represent actions that can be performed by objects belonging to this class.
- At last, end the class definition with a semicolon `;`.

**Creating a Class and Object (W3Schools style):**

```cpp
class MyClass {        // The class
  public:              // Access specifier
    int myNum;         // Attribute (int variable)
    string myString;   // Attribute (string variable)
};

int main() {
  MyClass myObj;  // Create an object of MyClass

  // Access attributes and set values
  myObj.myNum = 15;
  myObj.myString = "Some text";

  // Print attribute values
  cout << myObj.myNum << "\n";
  cout << myObj.myString;
  return 0;
}
```

**Class Example (Rectangle):**

```cpp
class Rectangle {
    public:
        int length;
        int breadth;

        int area() {
            return length * breadth;
        }

        int perimeter() {
            return 2 * (length + breadth);
        }
};

int main() {
    Rectangle r1;
    r1.length = 10;
    r1.breadth = 5;
    cout << r1.area(); // Output: 50
}
```

### Class Methods

- Methods are functions that belong to the class.
- We access methods just like we access attributes; by creating an object of the class and using the dot syntax (`.`).
- There are two ways to define functions that belong to a class:
    - **Inside class definition**
    - **Outside class definition:** We have to declare it inside the class and then define it outside of the class. This is done by specifying the name of the class, followed by the scope resolution `::` operator, followed by the name of the function:
        - example: `float Rectangle::perimeter()`

**Inside Class Definition:**

```cpp
class MyClass {
  public:
    void myMethod() { // Method/function defined inside the class
      cout << "Hello World!";
    }
};
```

**Outside Class Definition:**

To define a function outside the class definition, you declare it inside the class and then define it outside using the scope resolution operator `::`.

```cpp
class MyClass {
  public:
    void myMethod();   // Method/function declaration
};

// Method/function definition outside the class
void MyClass::myMethod() {
  cout << "Hello World!";
}
```

**Both ways together (`class_object.cpp`):**

```cpp
// class_object.cpp

class Rectangle {       // Class Name is Rectangle
public:                 // Access specifier
    float length;       // Attribute (float variable)
    float breadth;

    float area() {      // Method/function defined inside the class
        return length * breadth;
    };

    float perimeter();
};

float Rectangle::perimeter() {      // Method/function definition outside the class
    return 2 * (length + breadth);
}

int main() {
    Rectangle r1;       // Create an object of Rectangle
    r1.length = 5;      // Access attributes and set values
    r1.breadth = 10;

    // Calling Class functions upon object
    cout << "Area: " << r1.area() << endl;              // 50
    cout <<"Perimeter: " << r1.perimeter() << endl;     // 30

    return 0;
}
```

## Access Specifiers

- `public` - members are accessible from outside the class.
- `private` - members cannot be accessed from outside the class.
- `protected` - members cannot be accessed from outside the class, but can be accessed in inherited classes.
- If no access specifier is written, members of a class are `private` by default.
- The full accessibility matrix (same class / derived class / object) and the public/protected/private modes of inheritance are in [Inheritance](../160-Inheritance/README.md).

```cpp
class MyClass {
  public:    // Public access specifier
    int x;   // Public attribute
  private:   // Private access specifier
    int y;   // Private attribute
};

int main() {
  MyClass myObj;
  myObj.x = 25;  // Allowed (public)
  myObj.y = 50;  // Not allowed (private)
  return 0;
}
```

## Pointer to an Object and Objects in Heap

### Pointer to an object (memory still in stack)

```cpp
// Pointer to an Object in Heap  (Memory is still in Stack)
Rectangle r2;
Rectangle *ptr;
ptr = &r1;
ptr->length = 2;
ptr->breadth = 5;
cout << "Area: " << ptr->area() << endl;            // 10
cout <<"Perimeter: " << ptr->perimeter() << endl;   // 14
```

- We are using a pointer in the above example, but memory is still in stack, not in heap.
- **Dot operator (`.`)**: used to access members (attributes or methods) of an object directly, using a variable name, when you have an object instance.
- **Arrow operator (`->`)**: used for accessing the members of an object using a pointer on an object. It is a shorthand notation for dereferencing the pointer and accessing the members.
- The arrow (`->`) is a de-referencing operator; instead of using `*` (star), we can use this.
- Every pointer takes the same amount of memory whatever it points to; the size depends on the compiler/platform: 8 bytes on 64-bit, 4 bytes on 32-bit (2 bytes on old 16-bit compilers).

### How to create an object in Heap

- There is no name for the object, but a pointer is pointing onto that one.
- **Stack Object:** `Rectangle r;`
- **Heap Object:** `Rectangle *p = new Rectangle();`
- *Note:* In Java, we cannot create an object in the stack; objects are always created in a heap using `new`. But C++ gives us an option whether we want it in the stack or the heap.

```mermaid
graph LR
    subgraph Stack
    p[Pointer *p]
    end
    subgraph Heap
    obj[Rectangle Object]
    end
    p -->|Points to| obj
```

**Code Example:**

```cpp
Rectangle r; // Created in Stack

Rectangle *p;
p = new Rectangle; // Created in Heap

p->length = 15;
p->breadth = 10;
cout << p->area(); // Accessing using arrow operator
```

**More examples (`class_object.cpp`):**

```cpp
// class_object.cpp

// Rectangle *ptr2;
// ptr2 = new Rectangle;
// Define in 1 line, both are same
Rectangle *ptr2 = new Rectangle;    // Object created, but constructor not explicitly called 

ptr2->length = 8;
ptr2->breadth = 4;
cout << "Area: " << ptr2->area() << endl;            // 32
cout <<"Perimeter: " << ptr2->perimeter() << endl;   // 24

Rectangle *ptr3 = new Rectangle();    // Object created, default constructor called explicitly
ptr3->length = 9;
ptr3->breadth = 11;
cout << "Area: " << ptr3->area() << endl;            // 99
cout <<"Perimeter: " << ptr3->perimeter() << endl;   // 40
```

### `new Rectangle` vs `new Rectangle()`

- `Rectangle *ptr2 = new Rectangle` vs `Rectangle *ptr3 = new Rectangle()`:
    - If our class has a user-defined default constructor that initializes member variables or performs other necessary setup, using `new Rectangle();` ensures that the constructor is explicitly called during the object creation.
    - If our class has no user-defined default constructor, both forms are roughly equivalent.
    - It's a good practice to explicitly call the constructor for clarity and consistency.
- Constructors are covered in [Constructors and Destructors](../140-Constructors-and-Destructors/README.md).

## Data Hiding (Getters and Setters)

- Only the functions should be made **public**; data members should be made **private**.
- If data is made public, there are chances it may be mishandled. If mishandling is done, the functions of a class may not give right results, and we cannot rely on such classes.
- As now data members are private, we can't read or change their values directly. So we make functions to do so: **Getters (Accessor)** and **Setters (Mutator)**.

**Code Example:**

```cpp
class Rectangle {
private:
    int length;
    int breadth;

public:
    // Mutator (Setter)
    void setLength(int l) {
        if(l >= 0)
            length = l;
        else
            length = 0; 
    }
    // Accessor (Getter)
    int getLength() {
        return length;
    }
};
```

**Encapsulation example (W3Schools style):**

```cpp
class Employee {
  private:
    int salary;

  public:
    // Setter
    void setSalary(int s) {
      salary = s;
    }
    // Getter
    int getSalary() {
      return salary;
    }
};

int main() {
  Employee myObj;
  myObj.setSalary(50000);
  cout << myObj.getSalary();
  return 0;
}
```

## Types of Functions in a Class

- **Constructor** (Non-Parameterized, Parameterized, Copy) – see [Constructors and Destructors](../140-Constructors-and-Destructors/README.md)
- **Mutators** (`setLength`, `setBreadth`)
- **Accessors** (`getLength`, `getBreadth`)
- **Facilitators** (`area`, `perimeter`)
- **Inspector Function** (Enquiry - e.g., `isSquare()`. returns boolean or int).
- **Destructor** – see [Constructors and Destructors](../140-Constructors-and-Destructors/README.md)

## Scope Resolution Operator (`::`)

- We don't always elaborate functions inside the class. We just write the header/prototype inside, and the functions are elaborated outside the class using the **Scope Resolution Operator**.
- This shows that the scope of this function is within the class specified.
- **Mechanism:**
    - If we write the function **outside**, the machine code for that function is separately generated. Calls go to that function and return.
    - If we write the function **inside** the class, the machine code is replaced at the place of the function call (Inline).
- In C++, it is good practice to write the function outside using scope resolution unless logic is simple.

**Code Example:**

```cpp
class Rectangle {
    // ... data members ...
public:
    int area(); // Prototype only
};

// Definition outside class
int Rectangle::area() {
    return length * breadth;
}
```

## Inline Functions

- The functions which expand in the same line where they are called.
- There is no separate block for that function in machine code; it is pasted/copied at the place of call.
- **Automatic:** If we define a function *inside* a class, it is automatically inline.
- **Manual:** If we write a function *outside*, we can make it inline by adding the `inline` keyword.

## `this` Pointer

- How do you refer to the data members of the same class or the same object to avoid name ambiguity?
- We use `this->`.
- `this` is a pointer to the current object.

**Code Example:**

```cpp
Rectangle(int length, int breadth) {
    this->length = length;   // this->length refers to data member
    this->breadth = breadth; // breadth refers to parameter
}
```

## Structure vs Class

- In C language, structures can only have data members.
- In C++, structures can have data members as well as functions (similar to a class).

| Feature | Class | Structure (`struct`) |
| --- | --- | --- |
| **Default Access** | Private | Public |
| **Usage** | Used for Data Hiding & OOP | Used for grouping public data |

**Code Example:**

```cpp
struct Demo {
    int x;
    int y;
    
    void display() {
        cout << x << " " << y;
    }
}; // By default x, y and display are public
```

## Code Files

- [Classes.cpp](code/Classes.cpp) – `Rectangle` class with public `length`/`breadth`, `area()` and a perimeter function (named `parameter()`); uses an object on the stack, a pointer to a stack object, and an object created on the heap with `new Rectangle()`.
- [class_object.cpp](code/class_object.cpp) – `Rectangle` with `float` members, `area()` defined inside and `perimeter()` defined outside the class with `::`; stack object, pointer to an object, heap objects with `new Rectangle` vs `new Rectangle()`, with the expected output.

## Related Topics

- [Constants – const member functions](../040-Data-Types-and-Variables/README.md#const-member-functions) – `void Display() const`
- [Structures](../120-Structures/README.md) – structures in C/C++
- [Pointers and References](../090-Pointers-and-References/README.md) – pointers, `new` and heap memory
- [Constructors and Destructors](../140-Constructors-and-Destructors/README.md) – constructors, copy constructors (shallow/deep copy), destructors
- [Inheritance](../160-Inheritance/README.md) – inheritance, access specifier matrix, modes of inheritance
- [Polymorphism](../170-Polymorphism/README.md) – function overriding, virtual functions, abstract classes
- [Interview Questions](../900-Interview-Questions/README.md) – "Data Abstraction in C++", "Abstract Class in C++"

## Sources

- Deep Dive in C++ (Udemy) – Section 12: Introduction to OOPS ([PDF notes](../000-Archived/Deep-Dive-in-CPP/12-Introduction-to-OOPS/Section12-Introduction-to-OOPS.pdf))
- W3Schools C++ Tutorial (personal summary) – <https://www.w3schools.com/cpp/>

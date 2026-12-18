# Data Types and Variables

Data types define the type of data a variable can hold. This topic covers the data type categories, sizes and ranges, modifiers, variables, identifiers, constants, literals and type conversion.

## Data Types

There are 3 main categories of data types in C++:

* **Built-in / Primitive**
    * **Integral**
        * `int`
        * `char`
    * **Floating Point**
        * `float`
        * `double`
    * **Boolean** (`bool`)
    * **Void** (`void`)
* **Derived**
    * Array
    * Pointer
    * Reference
    * Function
* **User Defined / Abstract**
    * Struct
    * Class
    * Enum
    * Union
    * Typedef defined

### Classification Hierarchy

Section 5 view (here `char` and `bool` are grouped with the integer types):

```mermaid
graph TD
    DT[Data Types] --> P[Primitive]
    DT --> D[Derived]
    DT --> UD[User Defined]

    P --> INT[Integer]
    P --> FLT[Float]
    P --> V[Void]
    
    INT --> i[int]
    INT --> c[char]
    INT --> b[bool]
    
    FLT --> f[float]
    FLT --> d[double]

    D --> arr[Array]
    D --> ptr[Pointer]
    D --> ref[Reference]
    D --> func[Function]

    UD --> str[Structure]
    UD --> uni[Union]
    UD --> cls[Class]
    UD --> en[Enum]
```

Section 27 view (Boolean and Void as separate primitive groups):

```mermaid
graph TD
    DT[Data Types]
    DT --> Primitive[Built-in / Primitive]
    DT --> Derived[Derived]
    DT --> User[User Defined]

    Primitive --> Integral
    Primitive --> Float[Floating Point]
    Primitive --> Bool
    Primitive --> Void

    Integral --> Int
    Integral --> Char

    Float --> FloatType[Float]
    Float --> Double

    Derived --> Array
    Derived --> Pointer
    Derived --> Reference

    User --> Struct
    User --> Class
    User --> Enum
    User --> Union
```

### Primitive Types: Meaning, Size and Range

*Note: Sizes (bytes) can vary based on the compiler and system (16-bit vs 32-bit vs 64-bit).*

| Data Type | Meaning | Size (Bytes) | Range (Typical) | Description / Note |
| :--- | :--- | :---: | :--- | :--- |
| **int** | Integer | 2 or 4 (machine dependent) | $-32,768$ to $32,767$ (if 2 bytes); $-2,147,483,648$ to $2,147,483,647$ (if 4 bytes) | Stores whole numbers, without decimals |
| **float** | Floating Point | 4 | $1.5 \times 10^{-45}$ to $3.4 \times 10^{38}$ | Single precision. Stores fractional numbers; sufficient for storing 7 decimal digits |
| **double** | Double Floating Point | 8 | $5.0 \times 10^{-324}$ to $1.7 \times 10^{308}$ | Double precision. Stores fractional numbers; sufficient for storing 15 decimal digits |
| **char** | Character | 1 | $-128$ to $127$ (or $0$ to $255$) | Stores a single character/letter/number, or ASCII values |
| **bool** | Boolean | 1 | `true` (1) / `false` (0) | Boolean logic; stores `true` or `false` values |
| **void** | Valueless | 0 (no size) | – | Represents "nothing" |
| **wchar_t** | Wide Character | 2 or 4 | – | Character type larger than the normal 8-bit `char` |

#### int
- Range from -2147483648 to 2147483647 & size is 4 bytes (on most modern systems).
- `int number = 42;`

#### char
- Range from -128 to 127 or 0 to 255 & size is 1 byte.
- `char grade = 'A';`

#### bool
- Can store true or false & size is 1 byte.
- `bool isPassed = true;`

#### float
- Used for storing single-precision floating-point values & size is 4 bytes.
- `float pi = 3.14;`

#### double
- Used for storing double-precision floating-point values & size is 8 bytes.
- `double salary = 250000.75;`

#### void (valueless)
- Represents a valueless entity & used for those functions which do not return a value.
- `void` means "nothing".
- We cannot declare a variable of type `void` (e.g., `void x;` is invalid).
- However, we **can** declare a pointer of type `void`:

```cpp
void *ptr; // Valid generic pointer
```

#### Wide Character (`wchar_t`)
- A character data type but has a size greater than the normal 8-bit data type. Represented by `wchar_t`. It is generally 2 or 4 bytes long.
- `wchar_t test = L'ם';  // storing Hebrew character`

### Notes on Size and Encoding

* **ASCII & Unicode:**
    * Standard ASCII is used for basic characters.
    * **Unicode** (not unicorns) is used to support various national languages (Natural Languages).
    * See [http://www.unicode.org](http://www.unicode.org). While the data type (`wchar_t` etc.) is available, full Unicode support depends on the compiler/environment.
* **Integer Size:** The size of an `int` depends on the **word size** of the machine (the bit capacity the machine handles at once).

### ASCII Codes

Computers store characters as numbers (ASCII values).

* **A - Z**: $65 - 90$
* **a - z**: $97 - 122$
* **0 - 9**: $48 - 57$

### Derived Types

- **Arrays :** Collections of elements of the same data type.
    - `int numbers[5] = {1, 2, 3, 4, 5};`
- **Pointers :** Variables that store memory addresses. On 64-bit systems, a pointer usually takes 8 bytes.
    - `int* ptr = &number;`
- **References :** Alias for an existing variable.
    - `int &ref = number;`
- **Functions :** A function is a block of code that performs a specific task.

```cpp
// Function definition
int addNumbers(int a, int b) {
    return a + b;
}

// Function call
int result = addNumbers(5, 7);
```

### User Defined / Abstract Types

#### Class
Blueprint for creating objects, encapsulating data and methods.

```cpp
class Rectangle {
public:
    int length;
    int width;
    void calculateArea();
};
Rectangle myRect;
```

#### Structure
User-defined composite data type that groups variables under a single name.

```cpp
struct Point {
    int x;
    int y;
};
Point p1;
```

#### Union
Allows storing different data types in the same memory location. Only one member of the union can be accessed at a time.

```cpp
union MyUnion {
    int intValue;
    float floatValue;
    char charValue;
};
MyUnion u;
```

#### Enum (Enumeration)
User-defined data type with named constant values. If we want to define our own data type consisting of a set of named integer constants, we can use `enum`.

```cpp
enum Color { RED, GREEN, BLUE };
Color myColor = BLUE;

enum day {mon=1, tues, wed, thurs, fri, sat, sun};
```

**Example 1: Days of Week**
```cpp
enum day {mon, tue, wed, thu, fri, sat, sun};
// By default: mon=0, tue=1, wed=2, etc.

int main() {
    day d;
    d = mon;
    // ...
}
```

**Example 2: Departments (Custom Values)**
```cpp
// You can assign specific values
enum dept {CS=1, ECE, IT, CIVIL}; 
// CS=1, ECE=2, IT=3, CIVIL=4 (auto-increment)

int main() {
    dept d;
    d = CS;
}
```

#### Typedef
A keyword used to create a new name (alias) for an existing data type. It allows you to define a new name for an existing type, making your code more readable and providing a level of abstraction.

**Syntax:** `typedef <existing_type> <new_name>;`

```cpp
typedef int RajatInteger;
RajatInteger myNumber = 26;

// In modern C++ (C++11 and later), we can also use the `using` keyword to achieve the same result as typedef

using RajatInteger = int;
```

**Example:**
```cpp
typedef int marks;
typedef int rollno;

int main() {
    // 'marks' is now treated as 'int'
    marks m1, m2, m3; 
    
    // 'rollno' is now treated as 'int'
    rollno r1, r2;
    
    return 0;
}
```

## Modifiers

Modifiers alter the meaning of the base data type to fit various situations.

- **short :** Reduces the range of int (short int).
    - `short smallNumber = 10;`
- **long :** Increases the size/range of int (long int, long double).
    - `long bigNumber = 1000000;`
    - `long int`: 4 or 8 bytes
    - `long double`: 12 or 16 bytes (extended precision)
- **unsigned :** Represents (holds) only non-negative / positive values (unsigned int).
    - `unsigned int positiveNumber = 100;`
    - `unsigned int`: Range $0$ to $65,535$ (if 2 bytes)
    - `unsigned char`: Range $0$ to $255$
- **signed :** Represents both positive and negative values (default for int).
    - `signed int negativeNumber = -10;`

## Variables

- Variables are containers for storing data values.
- **Definition:** Variables are the names given to data storage locations in memory.
- Variables (also called **identifiers**) are names given by the programmer to store data.
- A variable must be declared before use. Declaration reserves memory in the Stack.
- Syntax : `type variableName = value;`
- `int number = 8` here `number` is a variable.

Common types for variables:

- `int` - stores integers (whole numbers), e.g., `123` or `-123`.
- `double` - stores floating-point numbers with decimals, e.g., `19.99`.
- `char` - stores single characters, e.g., `'a'`. Char values are surrounded by single quotes.
- `string` - stores text, e.g., `"Hello World"`. String values are surrounded by double quotes.
- `bool` - stores values with two states: `true` or `false`.

```cpp
int myNum = 5;               // Integer (whole number without decimals)
double myFloatNum = 5.99;    // Floating point number (with decimals)
char myLetter = 'D';         // Character
string myText = "Hello";     // String (text)
bool myBoolean = true;       // Boolean (true or false)

// Displaying variables
int myAge = 35;
cout << "I am " << myAge << " years old.";

// Declaring multiple variables
int x = 5, y = 6, z = 50;
cout << x + y + z;
```

### Declaration and Initialization

```cpp
int marks;        // Declaration
marks = 100;      // Assignment (100 is the Literal)
```

```cpp
int x;              // Declaration
int rollno;         // Variable naming convention
char group = 'A';   // Initialization
float price = 29.5f;
```

**Four Methods of Initialization:**

```cpp
int a = 10;     // 1. Copy Initialization
int b(10);      // 2. Direct Initialization
int c {10};     // 3. Uniform Initialization (C++11)
int d = {10};   // 4. Copy List Initialization
```

## Identifiers

- All C++ variables must be identified with unique names.
- These unique names are called **identifiers**.
- Names are case sensitive (`myVar` and `myvar` are different variables).

**Valid vs Invalid Declarations:**

* Variables cannot start with a number (e.g., `1x` is invalid).
* Variables cannot contain special characters except underscore `_`.
* Variables cannot be keywords.

```cpp
// Valid declarations
int x1;
int _x;

// Invalid declarations
// int 1x; (Cannot start with digit)
// int for; (Cannot use keywords)
```

## Constants (`const`)

- When we do not want to change existing variable values (to prevent a variable's value from being changed), we use the `const` keyword.
- This will declare the variable as "constant", which means unchangeable and read-only.

```cpp
const int myNum = 15;  // myNum will always be 15
myNum = 10;            // ERROR: assignment of read-only variable 'myNum'
```

- When we declare a constant variable, it must be assigned with a value, not like this :

```cpp
const int minutesPerHour;
minutesPerHour = 60; // error
```

### Rules for Constant Identifiers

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

See [Preprocessor Directives](../210-Preprocessor-Directives/README.md) for `#define`.

**We also use `#define x 10`. What is the difference?**

| Feature | `#define x 10` | `const int x = 10;` |
| :--- | :--- | :--- |
| **Type** | Preprocessor Directive (Symbolic Constant). | Constant Identifier. |
| **Scope** | Global (unless undefined). Part of the pre-compiler. | Follows variable scope rules. Part of the language/compiler. |
| **Memory** | Does **not** consume memory (text replacement). | Consumes memory. |
| **Usage** | Good for global constraints used everywhere. | Good for constants inside functions/classes. |

### Const in Functions

#### Const Member Functions

If we want to restrict a function from modifying the data members of a class, we add `const` to the function definition.

```cpp
void Display() const {
    // Cannot modify class variables here
}
```

#### Const Reference Parameters (Call by Reference)

In standard Call by Reference, the function accesses the actual memory location, meaning it *can* modify the original variable. If we want efficiency (no copying) but safety (no modification), we use `const`.

```cpp
void fun(const int &x, int &y);
```

* `x` cannot be modified by `fun`.
* Parameters can also be made constants.

### Constant Pointers & Pointers to Constants

Pointer to a constant (`const int *ptr`), constant pointer (`int *const ptr`) and constant pointer to a constant (`const int *const ptr`) are covered, with the cheat sheet and a diagram, in [Pointers and References](../090-Pointers-and-References/README.md#cc-const-pointers-cheat-sheet).

## Literals

### Number Systems (Prefixes)

* **Decimal:** No prefix. `int x = 10;`
* **Octal:** Prefix with **`0`**. `int x = 012;` (Value is 10)
* **Hexadecimal:** Prefix with **`0x`**. `int x = 0xA;` (Value is 10)

### Literals and Suffixes

1. **Floating Point:**
    * `float price = 12.5;` -> By default, `12.5` is treated as a `double`.
    * `float price = 12.5f;` -> The `f` suffix explicitly makes it a `float` literal.
    * *Note on assignments:* `int day = 1.7;` results in truncation (stores `1`).

2. **Long Integer:**
    * `long distance = 65839L;` -> The `L` suffix specifies a `long` type.

3. **Characters vs Strings:**
    * `char section = 'A';` -> Single quotes for `char`.
    * `char section = 65;` -> Valid (uses ASCII value of 'A').
    * `string name = "John";` -> Double quotes for `string`.
    * *Note:* `string` is not a primitive type; it is a Class provided by C++.

4. **Boolean:**
    * `bool b = true;`
    * `bool b = 1;` (1 implies true, 0 implies false).

### Scientific Numbers (Scientific Notation)

A floating-point number can also be a scientific number with an "e" (or "E") to indicate the power of 10.

```cpp
float f1 = 35e3;     // 35 * 10^3 = 35000
double d1 = 12E4;    // 12 * 10^4 = 120000
float a = 123e2;     // 123 * 10^2 = 12300
float a2 = 123e-2;   // 123 * 10^-2 = 1.23
```

## Type Conversion

- Converting one data type into another.
- Can be implicitly (automatic conversion by the compiler) or explicitly (conversion specified by the programmer).

### Implicit Type Conversion (Type Promotion / Coercion)

- It is performed automatically by the compiler.
- Implicit conversion of one data type to another by the compiler is called **Coercion** (type coercion).
- Generally involves promoting smaller types to larger types to prevent data loss.

```cpp
int a = 10;
double b = a;  // 'a' (int) is implicitly converted to double
std::cout << b;  // Output: 10 (b holds 10.0; cout prints it as 10)
```

- *Example:* `char a = 65.5;`
    - The floating-point value `65.5` is implicitly converted to integer `65`, then stored as char 'A'.
- All the data types of the variables are upgraded to the data type of the variable with largest data type.
- `bool -> char -> short int -> int -> unsigned int -> long -> unsigned long -> long long -> float -> double -> long double`

### Explicit Type Conversion (Type Casting)

- When the programmer explicitly specifies the type conversion.

#### Converting by assignment / C-Style Cast
- This is done by explicitly defining the required type in front of the expression in parenthesis.
- This can be also considered as forceful casting.
- Syntax: `(type) expression`

```cpp
double x = 1.2;
int sum = (int)x + 1;  // `x` is explicitly converted to `int`
```

#### Conversion using Cast operator / C++ Cast Operators
- A Cast operator is an unary operator which forces one data type to be converted into another data type.

1) `static_cast`: For well-defined and non-polymorphic type conversions (without runtime checks).

    ```cpp
    int a = 10;
    float b = static_cast<float>(a);
    ```

2) `dynamic_cast`: For safe casting of pointers or references in polymorphic inheritance hierarchies. Only works with polymorphic classes (classes with virtual functions).

    ```cpp
    class Base { virtual void func() {} };
    class Derived : public Base {};
    Base* basePtr = new Derived();
    Derived* derivedPtr = dynamic_cast<Derived*>(basePtr);  // Downcasting
    ```

3) `const_cast`: For adding or removing const or volatile qualifiers.

    ```cpp
    const int a = 10;
    int* b = const_cast<int*>(&a);
    ```

4) `reinterpret_cast`: For low-level, bitwise reinterpretation of data types.

    ```cpp
    int a = 65;
    char* b = reinterpret_cast<char*>(&a);  // Interpret `int` as `char*`
    ```

## Type Inference: `auto` and `decltype` (C++11)

### auto

* When we don't know the data type that we require or it depends on the result, then we can declare it as `auto`.
* Example:
    ```cpp
    auto x = 2 * 5.7 + 'a';   // automatically it will become double
    cout << x;
    ```
* We can use `auto` when we are calling a function and we don't know what the return type of that function is.

### decltype

* One more feature of C++11 is when we want to copy the data type of another variable but we don't know its data type, but we have the variable name, then we can use `decltype` function.
    ```cpp
    float y = 10.5;
    decltype(y) z = 12.5;
    ```
    * Data type of `z` will be the same as the data type of `y`.
    * Variable `z` will be of float type because `y` is of float type.

## Code Files

- [DataTypes.cpp](code/DataTypes.cpp) – prints `sizeof` for `char`, `unsigned char`, `int`, `float`, `long`, `double`, `long double` and the `CHAR_MIN`/`CHAR_MAX`, `UCHAR_MAX`, `INT_MIN`/`INT_MAX` limits (note: its comment `// -127 -> 128` for `CHAR_MIN CHAR_MAX` should read `-128 -> 127`; the `long` size shown as 4 is 8 on 64-bit Linux/macOS)
- [datatypes_size.cpp](code/datatypes_size.cpp) – prints the size of `char`, `bool`, `int`, `float`, `double`, `long`, `short int`, `long int`, `signed/unsigned long int`, `wchar_t` and the `char` min/max values, with sample output

## Related Topics

- [Computer Fundamentals](../010-Computer-Fundamentals/README.md) – number systems and conversions (binary, octal, hexadecimal)
- [C++ Basics](../030-CPP-Basics/README.md) – first program, comments, user input
- [Operators](../050-Operators/README.md)
- [Arrays](../080-Arrays/README.md), [Pointers and References](../090-Pointers-and-References/README.md), [Functions](../110-Functions/README.md) – the derived types in detail
- [Strings](../100-Strings/README.md) – the `string` class
- [Structures](../120-Structures/README.md), [Classes and Objects](../130-OOPS-Classes-and-Objects/README.md) – user-defined types in detail
- [Inheritance](../160-Inheritance/README.md) – "Constructor in Inheritance" from Deep Dive Section 27 lives there
- [Polymorphism](../170-Polymorphism/README.md) – virtual functions used by `dynamic_cast`
- [Preprocessor Directives](../210-Preprocessor-Directives/README.md) – `#define` constants and macros
- [Pointers and References](../090-Pointers-and-References/README.md#cc-const-pointers-cheat-sheet) – `const` pointers cheat sheet
- [Modern C++](../240-Modern-CPP/README.md) – index of C++11 features and where each one lives

## Sources

- Deep Dive in C++ (Udemy) – Section 5: C++ Basics ([PDF notes](../000-Archived/Deep-Dive-in-CPP/05-CPP-Basics/Section05-CPP-Basics.pdf); course files in the repo at `000-Archived/Deep-Dive-in-CPP/05-CPP-Basics/Course_Files/`, not published)
- Deep Dive in C++ (Udemy) – Section 27: Miscellaneous #2 ([PDF notes](../000-Archived/Deep-Dive-in-CPP/27-Miscellaneous-2/Section27-Miscellaneous-2.pdf); Variables and Literals handout in the repo at `000-Archived/Deep-Dive-in-CPP/27-Miscellaneous-2/Course_Files/VariableLiteralls.pdf`, not published)
- W3Schools C++ Tutorial (personal summary) – [https://www.w3schools.com/cpp/](https://www.w3schools.com/cpp/)
- GeeksForGeeks – [https://www.geeksforgeeks.org/cpp-data-types/](https://www.geeksforgeeks.org/cpp-data-types/)
- Unicode – [http://www.unicode.org](http://www.unicode.org)
- Deep Dive in C++ (Udemy) – Section 20: Constants, Preprocessor Directives, and Namespaces ([PDF notes](../000-Archived/Deep-Dive-in-CPP/20-Constants-Preprocessor-Directives-and-Namespaces/Section20-Constants-Preprocessor-Directives-and-Namespaces.pdf)) – `const`
- Deep Dive in C++ (Udemy) – Section 24: C++11 ([PDF notes](../000-Archived/Deep-Dive-in-CPP/24-CPP-11/Section24-CPP-11.pdf)) – `auto`, `decltype`

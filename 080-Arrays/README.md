# Arrays

- An array is a collection of elements of the same data type, stored in contiguous memory locations.
- Arrays are used to store multiple values in a single variable.
- The elements in an array are accessed using an index, which starts from 0 for the first element.

## Declaring an Array

- To declare an array:
    - define the variable type,
    - specify the name of the array followed by square brackets and
    - specify the number of elements it should store:
- `string cars[4];`
- `int myNum[3] = {10, 20, 30};`
- Can't declare array as `int a[];  // error` (size must be known or initialized)

```cpp
// 1. Standard Declaration
int A[5] = {1, 2, 3, 4, 5};
string cars[4] = {"Volvo", "BMW", "Ford", "Mazda"};
int myNum[3] = {10, 20, 30};

// 2. Float and Char Arrays
float B[5] = {1.2f, 2.2f, 3.3f, 4.4f};
char C[5] = {'A', 66, 'C', 68}; // 66 is ASCII for 'B', 68 for 'D'

// 3. Partial Initialization
// Remaining elements are automatically set to 0
int d[5] = {2, 4}; // Result: [2, 4, 0, 0, 0]

// 4. Automatic Size Deduction
int e[] = {1, 2, 3, 4}; // Compiler sets size = 4 automatically

// 5. Invalid Declaration
// int a[]; // Error: Size must be known or initialized
```

### Omit Array Size

- We don't have to specify the size of the array.
- The compiler is smart enough to determine the size of the array based on the number of inserted values (it will automatically be sized to the number of elements you insert):
- `string cars[] = {"Volvo", "BMW", "Ford"};`   // Size is 3 automatically

### Omit Elements on Declaration

- It is also possible to declare an array without specifying the elements on declaration, and add them later.
- `string cars[5]; cars[0] = "Volvo"; cars[1] = "BMW"; ...`
- `int numbers[5] = {1, 2};`   // {1, 2, 0, 0, 0}
    - Other values will be 0 by-default.

## Accessing and Changing Elements

- `int elementAtIndexTwo = myArray[2];` // Retrieves the element at index 2

```cpp
// Access an element
cout << cars[0]; // Outputs Volvo

// Change an element
cars[0] = "Opel";
```

## Get the Size of an Array

- To get the size of an array, you can use the `sizeof()` operator:
- `sizeof(myNumbers);`  // myNumbers is name of array
    - `sizeof` returns the size in **bytes**. To get the number of elements, divide by the size of one element: `sizeof(myArray) / sizeof(myArray[0])` (see the program below).

## Iterating Arrays

### 1. Traditional For Loop

```cpp
for (int i = 0; i < 5; i++) {
    cout << A[i] << endl;
}

// Loop through an array
for(int i = 0; i < 4; i++) {
  cout << cars[i] << "\n";
}
```

### 2. Range-based For Loop (For Each)

*Syntax introduced in C++11. Reads as "for every element x in collection A".*

```cpp
for (int x : A) {
    cout << x << endl;
}
```

### 3. Using References (`&`)

By default, the range-based loop creates a **copy** of the element. Use `&` to modify the original array.

```cpp
for (int &x : A) {
    ++x; // This modifies the actual values inside array A
}
```

See [Using Reference in Array](#using-reference-in-array) below for a full example.

**Note on `auto`:**

- We can use `auto` instead of `int` if we don't know / don't want to specify the data type manually.
- Example: `for (auto x : A)`
- Note: `auto` works on collections of values (vectors, lists, arrays, etc.) but does not work on raw pointers in this context.

## Simple Array Program

```cpp
// array.cpp

// Declaration and initialization of an integer array
int myArray[5]; // Declares an array of 5 integers

// Initializing elements individually
myArray[0] = 10;
myArray[1] = 20;
myArray[2] = 30;
myArray[3] = 40;
myArray[4] = 50;

// Declaration and initialization in one line
int anotherArray[] = {1, 2, 3, 4, 5}; // Compiler determines the size

// Getting the size of an array
int sizeOfArray = sizeof(myArray) / sizeof(myArray[0]);

// Output array
for (int i = 0; i < sizeOfArray; i++) {
    cout << myArray[i] << " ";
}

cout << endl;

// Output anotherArray using for-each
for (int i : anotherArray) {
    cout << i << " ";
}

/* Output :

10 20 30 40 50
1 2 3 4 5

*/
```

## Nested Loops

Used to iterate over dimensions or create patterns.

```cpp
for(int i = 1; i <= 5; i++)
{
    for(int j = 1; j <= 5; j++)
    {
         cout << "(" << i << ", " << j << ") ";
    }
    cout << endl;
}
```

**Output:**

```text
(1, 1) (1, 2) (1, 3) (1, 4) (1, 5)
(2, 1) (2, 2) (2, 3) (2, 4) (2, 5)
(3, 1) (3, 2) (3, 3) (3, 4) (3, 5)
(4, 1) (4, 2) (4, 3) (4, 4) (4, 5)
(5, 1) (5, 2) (5, 3) (5, 4) (5, 5)
```

## Multidimensional Arrays

- A multi-dimensional array is an array of arrays, where each element of the array is itself an array.
- We can have 2-Dimensional arrays, 3-Dimensional arrays, and so on.
- To declare a multi-dimensional array,
    - define the variable type,
    - specify the name of the array followed by square brackets which specify how many elements the main array has,
    - followed by another set of square brackets which indicates how many elements the sub-arrays have:
    - `string array2D[2][4];`

### Conceptual View vs. Reality

Visually, we think of a 2D array as a grid (Rows x Columns).
**Declaration:** `int A[3][4];` (3 Rows, 4 Columns)

| Row/Col | 0 | 1 | 2 | 3 |
| :--- | :--- | :--- | :--- | :--- |
| **0** | `[0][0]` | `[0][1]` | `[0][2]` | `[0][3]` |
| **1** | `[1][0]` | `15` | ... | ... |
| **2** | ... | ... | ... | ... |

**Reality (Memory):**
In reality it is a **Single Dimension Array** in memory (Row-Major Order). All rows are stored sequentially.
`[Row 0] [Row 1] [Row 2]`

- 2D array representation in memory:
    <img src="images/2d_array_representation.jpg" alt="2D Array Representation" width="500">

### Initialization

```cpp
// Nested braces (Readable)
int A[2][3] = {
    {2, 5, 9},
    {6, 9, 15}
};

// Flat list (Works same as nested braces)
int B[2][3] = {2, 4, 6, 3, 5, 7};   // works same as B[2][3] = {{2,4,6},{3,5,7}};
```

```cpp
// 2D Array :
string array2D[2][4] = {
    { "A", "B", "C", "D" },
    { "E", "F", "G", "H" }
};

// 3D Array :
string array3D[2][2][2] = {
    {
        { "A", "B" },
        { "C", "D" }
    },
    {
        { "E", "F" },
        { "G", "H" }
    }
};

// arrray_2d.cpp : We can define 2D array like this also (first size omitted) :
int a[][3] = { {1, 2, 3}, {2, 3, 5}, {5, 6, 7}};

for (auto &i : a) {
    for (auto j : i) {
        cout << j << " ";
    }
    cout << endl;
}

/* Output :

1 2 3
2 3 5
5 6 7

*/
```

### Access the Elements of a Multi-Dimensional Array

- To access an element of a multi-dimensional array, specify an index number in each of the array's dimensions:
    ```cpp
    cout << array2D[0][2];  // Outputs "C"
    ```

### Change Elements in a Multi-Dimensional Array

- To change the value of an element, refer to the index number of the element in each of the dimensions:
    ```cpp
    array2D[0][0] = "Z";
    cout << array2D[0][0];  // Now outputs "Z" instead of "A"
    ```

### Loop Through a Multi-Dimensional Array

#### 1. Using Nested For Loops

- To loop through a multi-dimensional array, we need one loop for each of the array's dimensions:
    ```cpp
    for(int i = 0; i < 2; i++) // Iterate Rows
    {
        for(int j = 0; j < 3; j++) // Iterate Columns
        {
             cout << A[i][j] << " ";
        }
        cout << endl;
    }
    ```
    ```cpp
    // 2D Array :
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 4; j++) {
            cout << array2D[i][j] << "\n";
        }
    }

    // 3D Array :
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            for (int k = 0; k < 2; k++) {
                cout << array3D[i][j][k] << "\n";
            }
        }
    }
    ```

#### 2. Using For-Each (Range-Based)

*Crucial Note:* When iterating a 2D array with `for-each`, you **must** use a reference (`&`) for the outer loop.

- **Why?** A 2D array is an "array of arrays". Without `&`, the inner array decays into a pointer, and you cannot run a range-based loop on a pointer.

```cpp
// Correct way to iterate 2D array
for (auto &row : A) {      // Access each row by reference
    for (auto col : row) { // Access each element in that row
        cout << col << " ";
    }
    cout << endl;
}
```

### Why we need Multi-Dimensional Arrays?

- Multi-dimensional arrays are great at representing grids.
- Spatial Representation: In computer graphics, 2D and 3D arrays are commonly used to represent images and three-dimensional spaces, respectively. Each element in the array corresponds to a pixel.

## Using Reference in Array

- **Reference**: Giving another name to same value
    - `int &x = y;   //  x is a reference to the variable y;`

    ```cpp
    // reference_in_array.cpp

    int array[5] = {1, 2, 3, 4, 5};

    for (int i : array) {
        ++i;    // will not change original value of array
    }
    for (int i : array) {
        cout << i << " ";   // output : 1 2 3 4 5
    }

    cout << endl;

    for (int &i : array) {  // using Reference : Giving another name to same value
        ++i;    // array value will also get modify
    }
    for (int i : array) {
        cout << i << " ";   // output : 2 3 4 5 6
    }

    // Using for each and reference in 2d array

    string array2D[2][3] = { {"00", "01", "02"}, {"10", "11", "12"} };

    for (auto &i : array2D) {
        for (auto &j : i) {
            cout << j << " ";   // output : 00 01 02, 10 11 12
        }
        cout << endl;
    }
    ```
- `for(int &i : array)`: This is a range-based for loop in C++.
- The loop variable `i` is declared as a reference to an integer (`int &i`), meaning that `i` will refer directly to the actual elements in the container `array`, rather than creating a copy of them.
- `++i;`: This line increments the value referred to by `i`. Since `i` is a reference to the elements in the container `array`, this operation modifies the original values in the array.
- We can use `auto` instead of `int` if we don't know data type. This will not work on pointer. Works only on collection of values, like vector, list, etc.

## Standard Template Library (STL) Arrays

- C++ also provides the `std::array` template class as part of the Standard Template Library.
- Using `std::array` provides additional benefits, such as bounds checking and compatibility with other STL algorithms.
- In C++ **Arrays have fixed sizes**, and modifying their size requires creating a new array. If we need a dynamic-size array, consider using `std::vector` from the STL.

    ```cpp
    #include <array>

    // Declaration and initialization of a std::array
    array<int, 5> stlArray = {10, 20, 30, 40, 50};

    // Accessing elements
    int value = stlArray[2];    // Retrieves the element at index 2
    int value2 = stlArray.at(0);    // Retrieves the element at index 0

    cout << value << " " << value2 << endl;  // 30 10
    ```

## Code Files

- [array.cpp](code/array.cpp) – declares and initializes 1D arrays, computes element count with `sizeof`, and prints them with a `for` loop and a for-each loop.
- [arrray_2d.cpp](code/arrray_2d.cpp) – defines a 2D array with the first size omitted (`int a[][3]`) and prints it with nested for-each loops.
- [reference_in_array.cpp](code/reference_in_array.cpp) – shows that a for-each copy does not change the array while `int &i` does, and iterates a 2D `string` array by reference.
- [stl_array.cpp](code/stl_array.cpp) – creates a `std::array<int, 5>` and reads elements with `[]` and `.at()`.

## Related Topics

- [Loops](../070-Loops/README.md) – `for`, while and range-based for loops
- [Pointers and References](../090-Pointers-and-References/README.md) – references and pointers in depth
- [Strings](../100-Strings/README.md) – character arrays
- [STL](../230-STL/README.md) – `std::array`, `std::vector` and other containers

## Sources

- Deep Dive in C++ (Udemy) – Section 8: Arrays ([PDF notes](../000-Archived/Deep-Dive-in-CPP/08-Arrays/Section08-Arrays.pdf))
- W3Schools C++ Tutorial (personal summary) – C++ Arrays, Omit Array Size (<https://www.w3schools.com/cpp/>)

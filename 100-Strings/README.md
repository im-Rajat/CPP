# Strings

There are two main ways to handle strings in C++:

1. **Using `char` Array** (available in both C and C++)
2. **`class string`** (`std::string`, only available in C++)

Let's first understand char array.

## Char Array

### Declaring and Initializing

- Different ways of declaring and initializing string using char array:
    ```cpp
    // char_array.cpp

    char arr1 = 'a';
    char arr2[10] = "Hello";
    char arr3[] = "Hello";
    char arr4[] = {'H', 'e', 'l', 'l', 'o', '\0'};
    char arr5[] = {65, 66, 67, 68, 69, '\0'};
    char *arr6 = "Hello";   // ill-formed since C++11; GCC accepts it only as an extension, with warning: ISO C++ forbids converting a string constant to 'char*'
    const char *arr7 = "Hello"; // to fix arr6 warning, add const

    cout << "arr1 = " << arr1 << endl;      // a
    cout << "arr2 = " << arr2 << endl;      // Hello
    cout << "arr3 = " << arr3 << endl;      // Hello
    cout << "arr4 = " << arr4 << endl;      // Hello
    cout << "arr5 = " << arr5 << endl;      // ABCDE
    cout << "arr6 = " << arr6 << endl;      // Hello
    cout << "arr7 = " << arr7 << endl;      // Hello
    ```
- Declaring & Initializing String:
    <img src="images/char_array.jpg" alt="Char Array" width="500">

> **Warning (ISO C++11):** Conversion from string literal to `char*` is not allowed (ill-formed). GCC still compiles it with a warning, only as an extension.
> ```cpp
> char *S = "Hello"; // Not allowed since C++11 (GCC: warning as an extension)
> const char *S = "Hello"; // Correct way for literals
> ```

### Key Concepts

- **Quotes:**
    - Use Single Quotes `''` for `char`
    - Use Double Quotes `""` for string
- **Storage:** String literals are stored in read-only data (not the code section), so they must not be modified.
    - A literal is a notation for representing a fixed value in source code.
    - Literals can be used to represent constants of various types, such as integers, floating-point numbers, characters, and more.
    - If you want a string in the **Heap**: allocate it with `new` and keep its address in a character pointer (`char *s = new char[100];`). A `char*` by itself does not put anything on the heap.
    - If you want a string in the **Stack**: go for a character array (`char[]`).
- **Termination:** Strings must end with a Null character `'\0'` (numeric value 0).

### Reading Input

- Just `cin` only takes characters up to the first white space (reads only the first word, stops at space).
- To read sentences (handling spaces):
    - `cin.get(name, 20);` reads input up to `'\n'` and keeps `'\n'` in the stream.
        - `get` leaves the 'Enter' key (newline) in the buffer. The next string input will read that empty line.
        - **Fix:** Use `cin.ignore();` after using `cin.get()`.
    - `cin.getline(name, 20);` reads a whole line, up to, but not including the Enter key, and stops (`'\n'` is removed from the stream).
        - **Recommendation:** Use this for multiple lines as it handles the newline character automatically.
    - In short: `cin.get()` is the same as `cin.getline()`, except it keeps the newline character.
- Example:
    ```cpp
    // char_array.cpp

    char name[20];
    cout << "Enter name: ";
    cin >> name;    // Reads until the first whitespace character, read only first word not whole sentence
    cout << "name = " << name << endl;  // Rajat
    cin.ignore();   // to handle any leftover newline characters or other unwanted characters in the input buffer

    // cin.get() is used for accessing character array
    char data[20];
    cout << "Enter Something for cin.get(): ";
    cin.get(data, 20);   //  get will not read enter key, second string will take that enter as '\n' string
    cout << "data = " << data << endl;      // How are you?
    cin.ignore();   // to handle any leftover newline characters or other unwanted characters in the input buffer

    // `cin.getline()` reads input up to `'\n'` and stops (no need to use cin.ignore())
    char data2[20];
    cout << "Enter Something for cin.getline(): ";
    cin.getline(data2, 20);
    cout << "data2 = " << data2 << endl;    // I am fine
    ```
- Reading into a character pointer also works, as long as the pointer points to allocated memory:
    ```cpp
    char *s = new char[100];   // the pointer must point to memory before reading into it
    cout<<"Enter a String";
    cin>>s;
    cin.getline(s, 100);
    ```

### Char Array / String Built-in Functions (`<cstring>` / `<string.h>`)

- Need to include `#include <cstring>` or `#include <string.h>`
    - `<cstring>` is the C++ version of the C header `<string.h>`. It is part of the C++ Standard Library and contains the same functions as `<string.h>`, but they are encapsulated within the `std` namespace. So, when you use `<cstring>`, you should use the std namespace or include it explicitly:
        ```cpp
        #include <cstring>

        // Or use std::function
        std::size_t length = std::strlen("Hello");
        ```
    - `<string.h>` is the C version of the header and is typically used in C programs. If you are writing C++ code, it is generally recommended to use `<cstring>` for better compatibility with C++ and to take advantage of the std namespace.
        ```cpp
        #include <string.h>

        const char *source = "Hello, World!";
        char destination[20];

        strcpy(destination, source);
        printf("Copied string: %s\n", destination);
        ```

#### Summary Table

| Function | Usage | Description |
| --- | --- | --- |
| `strlen(s)` | `int len = strlen(s);` | Returns string length. |
| `strcat(dest, src)` | `strcat(s1, s2);` | Concatenates `src` to `dest`. `dest` becomes `dest + src`. |
| `strncat(dest, src, n)` | `strncat(s1, s2, 3);` | Concatenates only `n` letters of `src` to `dest`. |
| `strcpy(dest, src)` | `strcpy(s1, s2);` | Copies `src` string into `dest`. |
| `strncpy(dest, src, n)` | `strncpy(s1, s2, 5);` | Copies only `n` characters. |
| `strstr(main, sub)` | `if(strstr(s1, s2) != NULL)` | Finds a substring. Returns pointer to occurrence or `NULL`. |
| `strchr(main, char)` | `strchr(s1, 'a');` | Finds first occurrence of a character. |
| `strcmp(s1, s2)` | `int res = strcmp(s1, s2);` | Compares 2 strings. Returns: `-ve` (s1 < s2), `0` (equal), `+ve` (s1 > s2). |
| `strtol(s1, NULL, 10)` | `long n = strtol(s, NULL, 10);` | String to Long Int (10 is the base/decimal). |
| `strtof(s1, NULL)` | `float f = strtof(s, NULL);` | String to Float. |
| `strtok(s1, "=;")` | `char* token = strtok(s, "=;");` | Tokenizes string using delimiters (e.g., `=` or `;`). |

#### Examples

- `strlen(s)`   // for string length
    ```cpp
    // strlen: String Length

    char str[] = "Hello";
    int length = strlen(str);
    cout << "Length of string: " << length << endl;     // 5
    ```
- `strcat(destination, source)` // for concatenate strings, source string will be added in destination string, destination will become destination + source.
    ```cpp
    // strcat: Concatenate strings

    char source[] = " World";
    char destination[20] = "Hello";
    strcat(destination, source);
    cout << "Concatenated string: " << destination << endl;     // Hello World
    ```
- `strncat(destination, source, number of letters of second string to concatenate with first)`   // Concatenate with limited characters
    ```cpp
    // strncat: Concatenate with limited characters

    char source2[] = " Universe";
    strncat(destination, source2, 4); // Concatenate only the first 4 characters of source2
    cout << "Partially concatenated string: " << destination << endl;   // Hello World Uni
    ```
- `strcpy(destination, source)` // copy source string to destination
    ```cpp
    // strcpy: Copy string

    char source3[] = "Copy";
    char destination2[20];
    strcpy(destination2, source3);
    cout << "Copied string: " << destination2 << endl;      // Copy
    ```
- `strncpy(destination, source, length)` // Copy string with limited characters
    ```cpp
    // strncpy: Copy string with limited characters
    char source4[] = "Partial Copy";
    char destination3[20] = {};    // zero-initialized: strncpy does not add '\0' here, so the zeros terminate the string
    strncpy(destination3, source4, 7); // Copy only the first 7 characters of source4
    cout << "Partially copied string: " << destination3 << endl;    // Partial
    ```
- `strstr(main, sub)`   // to find substring. Returns `NULL` if not found (using that `NULL` will crash), so use `if(strstr(s1,s2)!=NULL) {…}`
    ```cpp
    // strstr: Find substring

    char mainStr[] = "Hello World";
    char subStr[] = "World";
    if (strstr(mainStr, subStr) != NULL) {
        cout << "Substring found!" << endl;     // Substring found!
    } else {
        cout << "Substring not found." << endl;
    }
    ```
- `strchr(main, char)`; // find (first) occurrence of a character in string
    ```cpp
    // strchr: Find character occurrence

    char searchChar = 'o';
    char* charPtr = strchr(mainStr, searchChar);
    if (charPtr != NULL) {
        cout << "Character found at position: " << (charPtr - mainStr) << endl;     // 4
    } else {
        cout << "Character not found." << endl;
    }
    ```
- `strcmp(str1, str2)` ;    // compare 2 strings, return -ve, 0 (when strings are same), +ve
    ```cpp
    // strcmp: Compare strings

    char str1[] = "Hello";
    char str2[] = "World";
    int comparisonResult = strcmp(str1, str2);
    cout << "Comparison result: " << comparisonResult << endl;      // -1 (any negative value)
    ```
- `strtol(str1, NULL, 10)`  // string to long int, where 10 (decimal) is base
    ```cpp
    // strtol: String to long int

    char str3[] = "123";
    long intResult = strtol(str3, NULL, 10);
    cout << "String to long int: " << intResult << endl;    // 123
    ```
- `strtof(str1, NULL)`  // string to float
    ```cpp
    // strtof: String to float

    char str4[] = "3.14";
    float floatResult = strtof(str4, NULL);
    cout << "String to float: " << floatResult << endl;     // 3.14
    ```
- `strtok(str1, "=;")`  // to tokenize a string, where `=;` is token/delimiter.
    ```cpp
    // Example for strtok

    char str5[] = "key1=value1;key2=value2";
    char* token = strtok(str5, "=;");
    while (token != NULL) {
        cout << "Token: " << token << endl;     // Token: key1
        token = strtok(NULL, "=;");             // Token: value1 .....
    }
    ```
- Working code with all above examples is in [char_functions.cpp](char_functions.cpp).

## Class String (`std::string`)

- Requires: `#include <string>` (you must include the `<string>` library to work with strings).
- How to define a string:
    - `string str`
- Declaration and Initialization of String:
    - `std::string newStr = "You are learning C++";`
    ```cpp
    // Include the string library
    #include <string>

    // Create a string variable
    string greeting = "Hello";
    ```

### Input

- `cin >> str`  // takes only one word
- `getline(cin, str)`   // can take a full sentence

```cpp
string str;
cin >> str;           // Reads only one word
getline(cin, str);    // Reads a full sentence
```

`cin` considers whitespace (space, tab, etc.) as a terminating character, so it can only read a single word.

```cpp
string fullName;
cout << "Type your full name: ";
cin >> fullName;
cout << "Your name is: " << fullName;
// Input: John Doe
// Output: Your name is: John
```

To read a full line of text, use the `getline()` function.

```cpp
string fullName;
cout << "Type your full name: ";
getline (cin, fullName);
cout << "Your name is: " << fullName;
// Input: John Doe
// Output: Your name is: John Doe
```

### String Class Functions / Operations on Strings

#### Input Functions

- `getline(cin, str)`: store a stream of characters as entered by the user
- `push_back('c')`: input (insert) a character at the end of the string
- `pop_back()`: delete the last character from the string.
    ```cpp
    string str1;
    cout << "Enter str1: ";
    getline(cin, str1);     // Taking string input
    cout << "str1 = " << str1 << endl;

    str1.push_back('r');    // Inserting a character
    cout << "str1.push_back('r') = " << str1 << endl;

    str1.pop_back();        // Deleting a character
    cout << "str1.pop_back() = " << str1 << endl;
    ```

#### Capacity & Size (String Length)

- `str.size()`: Returns the size (length) of the string
- `str.length()`: Alias of size, returns the size of the string (`txt.length()` is the same as `txt.size()`)
- `str.capacity()`: Returns the capacity (current allocated storage) allocated to a string by the compiler
- `str.reserve(100)`: Changes the capacity of the string
- `str.resize(30)`: Resizes the string (pads or truncates)
- `shrink_to_fit()`: reduces the capacity of the string object to fit its actual length
- `s.max_size()`: Maximum size a string can reach
- `s.clear()`: Clears the contents
- `s.empty()`: Returns boolean (true if empty)

    ```cpp
    cout << "str1.size() = " << str1.size() << endl;
    cout << "str1.length() = " << str1.length() << endl;
    cout << "str1.capacity() = " << str1.capacity() << endl;
    str1.resize(100);
    cout << "str1.capacity() after str1.resize(100); = " << str1.capacity() << endl;
    str1.shrink_to_fit();
    cout << "str1.capacity() after str1.shrink_to_fit() = " << str1.capacity() << endl;
    ```
    ```cpp
    // String Length
    string txt = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    cout << "The length of the txt string is: " << txt.length();

    // txt.length() is the same as txt.size();
    ```

**Create String of Specific Length:**

```cpp
string str = "";
str.resize(len);
```

#### Modification

- `s.append("Bye")`: Adds to end.
- `s.insert(3, "kk")`: Inserts "kk" at index 3.
- `s.insert(3, "Apple", 2)`: Inserts first 2 chars of "Apple" at index 3.
- `s.replace(3, 5, "aa")`: 3 is starting index, 5 is length from starting index; replaces the next 5 chars with "aa".
- `s.erase()`: Same as `clear()`.
- `s.push_back()` / `s.pop_back()`: see [Input Functions](#input-functions) above.
- `s1.swap(s2)`: Swaps the contents of two strings.

#### Search & Copy

- `s.copy(char* des, size_t count, size_t pos = 0)`: Copy `count` characters (starting at `pos`) to a char array `des[]`. The count is required, and no `'\0'` is added.
- `s.find(str)` or `s.find(char)`: To find occurrence of string or char; returns index of first occurrence.
- `s.rfind(str)`: To find occurrence of string or char from the **right** (end / right hand side) and return index.
    - *Note:* If not found, returns `string::npos` (which is effectively -1 / largest unsigned int). So if the returned index is greater than the length of the string, it means it didn't find the string or char.
- `s.find_first_of('a', 3)`: Find 'a', starting the search from index 3 onwards.
- `s.find_last_of("le")`: Search from right hand side; returns index of *any* of the characters found first.
- `s.substr(start, number)`: Extract a portion of the string.
- `s.compare(str)`: Dictionary comparison (returns -ve, 0, +ve).

#### Member Function Examples

- **Constructor:**
    ```cpp
    std::string str1;                   // Default constructor
    std::string str2("Hello, World!");  // Constructor with a C-string
    std::string str3(5, 'A');           // Constructor with repetition
    ```
- **Assignment:**
    ```cpp
    std::string str4 = "C++";
    std::string str5;
    str5 = str4;  // Assignment
    ```
- **Concatenation:**
    ```cpp
    std::string str6 = "Hello, ";
    std::string str7 = "World!";
    std::string result = str6 + str7;  // Concatenation
    ```
    ```cpp
    string firstName = "John ";
    string lastName = "Doe";

    // String Concatenation
    string fullName = firstName + lastName;

    // Append
    string fullName2 = firstName.append(lastName);
    ```
- **Accessing Characters:**
    ```cpp
    std::string str9 = "Example";
    char firstChar = str9[0];    // Accessing first character
    char lastChar = str9.back();  // Accessing last character
    ```
- **Substring:**
    ```cpp
    std::string str10 = "Programming";
    std::string subStr = str10.substr(3, 5);  // Get substring from position 3 with length 5
    ```
- **Find:**
    ```cpp
    std::string str11 = "C++ is powerful";
    size_t pos = str11.find("power");  // Find the position of the substring "power"
    ```
- **Replace:**
    ```cpp
    std::string str12 = "C++ is great";
    str12.replace(7, 5, "awesome");  // Replace "great" with "awesome"
    ```
- **Erase:**
    ```cpp
    std::string str13 = "Remove this";
    str13.erase(7, 5);  // Erase 5 characters starting from position 7
    ```
- **Compare:**
    - Similar to `strcmp`, compares strings in dictionary order and returns result as -ve, 0, +ve.
    ```cpp
    std::string str14 = "apple";
    std::string str15 = "orange";
    int result = str14.compare(str15);  // Compare strings lexicographically
    ```

### Operators Defined on the String Class

- `str.at(5)`   // similar to `str[5]`
- `str.front()` // return first character of string
- `str.back()`  // return last character of string
- `[]`: Overloaded array operator (access via index)
- `+`: Concatenation

## String Class Iterators

Iterators act like pointers to characters within the string (can read and modify).

- `string::iterator`: iterator object works like a pointer to a character in a string
- `begin()`: Points to first char.
- `end()`: Points to position *after* last char.
- `string::reverse_iterator`
- `rbegin()`: Reverse iterator start.
- `rend()`: Reverse iterator end.

### Iterator Diagram

```mermaid
graph LR
    subgraph Memory
    direction LR
    A[H] --- B[e] --- C[l] --- D[l] --- E[o]
    end

    ptr1["begin()"] --> A
    ptr2["end()"] -.-> F["one past the last char"]
    F --- E
    style F stroke-dasharray: 5 5
```

### Examples

**1. Basic Iterator (Modify string)**

```cpp
// Part 1: Convert each character to uppercase using iterators
string str1 = "today";
string::iterator it1;
for (it1 = str1.begin(); it1 != str1.end(); it1++) {
    // cout << *it1;
    *it1 = *it1 - 32; // Convert to uppercase
}
cout << str1 << endl;  // Output: TODAY
```

**2. Reverse Iterator**

```cpp
// Part 2: Print the reversed string
string str2 = "today";
string::reverse_iterator it2;
for (it2 = str2.rbegin(); it2 != str2.rend(); it2++) {
    cout << *it2;
}
cout << endl;  // Output: yadot
```

**3. Standard Loop (Equivalent logic, using array indexing)**

```cpp
// Part 3: Convert each character to uppercase using array indexing
string str3 = "today";
for (int i = 0; str3[i] != '\0'; i++) {
    cout << str3[i];  // Output: today
    str3[i] = str3[i] - 32; // Convert to uppercase
}
cout << endl << str3;  // Output: TODAY
```

## Code Files

- [char_array.cpp](char_array.cpp) – different ways to declare and initialize char-array strings, and reading them with `cin`, `cin.get()` and `cin.getline()`.
- [char_functions.cpp](char_functions.cpp) – examples of `<cstring>` functions: `strlen`, `strcat`, `strncat`, `strcpy`, `strncpy`, `strstr`, `strchr`, `strcmp`, `strtol`, `strtof`, `strtok`.
- [iterators.cpp](iterators.cpp) – uppercases a `string` with `string::iterator`, prints it reversed with `reverse_iterator`, and uppercases via index access.
- [string_functions.cpp](string_functions.cpp) – `std::string` input with `getline`, `push_back`, `pop_back`, and size/length/capacity with `resize` and `shrink_to_fit`.

## Sources

- Deep Dive in C++ – my section notes: [Section 10: Strings](../000-Archived/Deep-Dive-in-CPP/10-Strings/Section10-Strings.pdf)
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)

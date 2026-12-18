# Standard Template Library (STL)

The STL is C++'s built-in library of generic classes and functions (templates) for managing collections of data.

## What is STL?

* **STL (Standard Template Library):** A collection of built-in classes in C++ meant for managing collections of data.
* It consists of generic classes and functions (templates) that allow developers to write efficient and reusable code.

---

## Data Structures

**Definition:** A data structure is a collection of data and the arrangement of that data for its efficient utilization.

* Depending on our utilization, we can arrange the data so that it can be utilized efficiently.
* **Efficiency:** Measured in terms of **Time** and **Space**. We want data to be stored/retrieved easily (Time) and occupy less memory (Space).

### Types of Data Structures

* **Array:** Size is fixed.
* **Singly Linked List:** Size is variable (Forward pointer only).
* **Doubly Linked List:** Forward and Backward pointers.
* **Stack:** LIFO (Last In, First Out).
* **Queue:** FIFO (First In, First Out).
* **Deque:** Double-ended queue.
* **Priority Queue:** Elements are sorted by priority.
* **Map:** Key-Value pairs.
* **Set:** Collection of unique keys.

> **Note:** C++ provides a built-in library of classes for all of these data structures, known as the **STL**.

---

## Components of STL

The STL consists mainly of **Algorithms**, **Containers**, and **Iterators**.

### 1. Algorithms

Built-in functions meant for managing containers and performing operations on them.

* `Search()`
* `Sort()`
* `Binary_search()`
* `Reverse()`
* `Concat()`
* `Copy()`
* `Union()`
* `Intersection()`
* `Merge()`
* `Heap()`

> **Note:** In code the function names are lowercase and live in `<algorithm>`, e.g. `search()`, `sort()`, `binary_search()`, `reverse()`, `copy()`, `set_union()`, `set_intersection()`, `merge()`, `make_heap()`. There is no `concat()`; joining is done with `insert()` or `copy()`.

### 2. Containers

Containers are objects that hold a collection of data (a list of data). They are implemented as template classes (generic), meaning they can work for any data type.

#### Classification of Containers

```mermaid
graph TD
    STL[STL Containers]
    Seq[Sequence Containers]
    Assoc[Associative Containers]
    Adapt[Container Adapters]

    STL --> Seq
    STL --> Assoc
    STL --> Adapt

    Seq --> Vec[Vector]
    Seq --> List[List]
    Seq --> FList[Forward List]
    Seq --> Deque[Deque]

    Assoc --> Set[Set / Multiset]
    Assoc --> Map[Map / Multimap]

    Adapt --> Stack[Stack]
    Adapt --> Queue[Queue]
    Adapt --> PQ[Priority Queue]
```

#### Detailed Container List

**A. Vector**

* Like an array, but the size is **not fixed** (dynamic array).
* **Functions:**
    * `push_back()`: Insert at the end.
    * `pop_back()`: Delete from the end.
    * `insert()`: Insert at a specific index.
    * `erase()`: Remove elements (the `remove()` algorithm only moves elements and is used together with `erase()`).
    * `size()`: Returns current size.
    * `empty()`: Checks if vector is empty.

**B. List**

* Implemented as a **Doubly Linked List**.
* **Functions:** Same as Vector, plus insertion/deletion is efficient from both ends.
    * `push_front()`
    * `pop_front()`
    * `front()`: Access first element.
    * `back()`: Access last element.

**C. Forward_list (Introduced in C++11)**

* Implemented as a **Singly Linked List**.
* **Functions:** Same as List, but **`push_back` is not available** (expensive for singly linked lists).

**D. Deque (Double Ended Queue)**

* Similar to a vector (arrays), but allows insertion/deletion from **both ends** (front and back).
* **Functions:** Same as List.
* *Comparison:* `list`, `forward_list`, and `deque` share many functions, but `vector` cannot efficiently insert/delete from the front.

**E. Priority_queue**

* Implemented using **Heap Data Structure**.
* **Max Heap:** Whenever we `pop()`, the largest element is deleted.
* **Functions:**
    * `push()`
    * `pop()`
    * `empty()`
    * `size()`

**F. Stack**

* **LIFO** (Last In, First Out).
* **Functions:** Same as `priority_queue`.

**G. Set**

* Collection of **unique** elements.
* Duplicates are **not allowed**.
* Elements are kept in sorted order (`unordered_set` has no particular order).
* **Functions:** `insert()`.

**H. Multiset**

* Same as Set but **allows duplicates**.

**I. Map**

* Stores **Key-Value pairs**.
* `map` uses a balanced binary search tree (keys kept sorted); `unordered_map` uses a Hash Table.
* Keys must be **unique**.

**J. Multimap**

* Same as Map but **keys can be duplicate**. (However, exact same key-value pairs should not be redundant).

**K. Queue**

* **FIFO** (First In, First Out).
* **Functions:**
    * `empty()`
    * `size()`
    * `swap()`: Exchange contents of two queues (must be same type, sizes can differ).
    * `front()`
    * `back()`
    * `push(x)`: Adds element `x` to the end (rear).
    * `pop()`: Deletes the first element (front).
    * `emplace()`: Construct and insert element at the end.

### 3. Iterators

* Used for iterating (traversing) through a collection of values.
* Available for accessing all containers.
* Act like pointers to elements inside the collection.

---

## Usage Examples (Code)

### Basic Vector Usage

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 1. Create Object
    vector<int> v;

    // Alternative declarations:
    // vector<int> v(5);          // Size 5
    // vector<int> v = {10, 20};  // Initial values

    // 2. Insertion
    v.push_back(10);
    v.push_back(20);
    v.push_back(30);

    // 3. Deletion
    v.pop_back(); // Removes 30

    return 0;
}
```

### Iterating through Containers

There are two main ways to iterate:

**1. Range-based for loop (C++11)**

```cpp
for (int x : v) {
    cout << x << endl;
}
```

**2. Using Iterator Classes**

`begin()` points to the first element. `end()` points to the position *after* the last element.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {10, 20, 30, 40};

    // Declaration
    vector<int>::iterator itr;

    // Loop
    for(itr = v.begin(); itr != v.end(); itr++) {
        // Need to dereference (*) because iterator is like a pointer
        cout << *itr << endl;
    }

    // Modifying values using iterators
    for(itr = v.begin(); itr != v.end(); itr++) {
        *itr = *itr + 1; // Increment value by 1
        cout << *itr << endl;
    }

    return 0;
}
```

**Note:**

* `rbegin()` and `rend()` are available for reverse traversal (from the rear end).
* The ability to modify values via iterators (`++*itr`) makes C++ very powerful.
* This concept is similar to the **Collection Framework** in Java.

### Map Usage Example

```cpp
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<int, string> m;

    // Insertion
    m.insert(pair<int, string>(1, "John"));
    m.insert(pair<int, string>(2, "Ravi"));
    m.insert(pair<int, string>(3, "Khan"));

    // Iteration
    map<int, string>::iterator itr;
    for(itr = m.begin(); itr != m.end(); itr++) {
        cout << itr->first << " " << itr->second << endl;
    }

    // Access using iterator:
    // itr->first  gives the Key
    // itr->second gives the Value

    return 0;
}
```

[STL_Map.cpp](code/STL_Map.cpp) also shows `m.find(key)` (returns an iterator to the pair) and `m[key]` access.

---

## STL Cheat Sheet (CPP_STL.cpp)

[CPP_STL.cpp](code/CPP_STL.cpp) is a personal quick-reference of STL syntax, with the container contents written in comments after each call. It is **not meant to compile** (the file says so: variable names are reused on purpose to explain). It covers:

* **Pairs** – `pair<int,int>`, nested `pair<int, pair<int,int>>`, arrays of pairs, `.first` / `.second`.
* **Vector** – `push_back` vs `emplace_back`, `vector<pair<int,int>>`, size/fill constructors (`v(5, 100)`, `v(5)`), copy constructor, iterators (`begin`, `end`, `rbegin`, `rend`), `v[i]` / `at()` / `back()`, three ways to print, `erase` (single and `[start, end)` range), `insert` (single, count, range from another vector), `size`, `pop_back`, `swap`, `clear`, `empty`.
* **List** – `push_front` / `emplace_front`, rest same as vector.
* **Deque** – push/emplace/pop at both ends, `front`, `back`.
* **Stack** – `push`, `emplace`, `top`, `pop`, `size`, `empty`, `swap` (no indexing).
* **Queue** – `push`, `emplace`, `front`, `back`, `pop`.
* **Priority queue** – max heap by default; min heap with `priority_queue<int, vector<int>, greater<int>>`.
* **Set** – sorted unique elements, `insert`, `emplace`, `find`, `erase` (by value, iterator or range), `count`, `lower_bound` / `upper_bound`.
* **Multiset** – duplicates allowed; `erase(value)` removes all copies, `erase(find(value))` removes one.
* **Unordered set** – no order, no `lower_bound` / `upper_bound`, usually faster except on hash collisions.
* **Map** – keys of any type (including `pair`), `mpp[key]`, `emplace`, `insert`, iteration, `find`, `lower_bound` / `upper_bound`; **multimap** (duplicate keys, no `mpp[key]`) and **unordered_map**.
* **Extras** – `sort` on ranges, descending with `greater<int>`, custom comparator `comp` for pairs, `__builtin_popcount` / `__builtin_popcountll`, `next_permutation`, `max_element`.

## Code Files

- [CPP_STL.cpp](code/CPP_STL.cpp) – the owner's big STL cheat sheet (pairs, vector, list, deque, stack, queue, priority queue, set, multiset, unordered set, map, multimap, unordered map, sort/comparators and other algorithms); explanation only, not compilable.
- [STL.cpp](code/STL.cpp) – `std::list` with `push_back`, iterator loop that increments each value (`++*itr`), `pop_back` and a range-based for loop.
- [STL_Map.cpp](code/STL_Map.cpp) – `std::map<int, string>` with `insert(pair...)`, iterator loop over `first`/`second`, `find()` and `operator[]`.

## Related Topics

- [Arrays](../080-Arrays/README.md) – built-in arrays and `std::array`
- [Templates](../200-Templates/README.md) – STL containers and algorithms are templates
- [Data Types & Variables](../040-Data-Types-and-Variables/README.md#type-inference-auto-and-decltype-c11) – `auto`; [Loops](../070-Loops/README.md) – range-based for loop
- [Interview Questions](../900-Interview-Questions/README.md)

## Conceptual Review Questions

**Q: From where does insertion and deletion get accomplished in Queues?**

* **Rear** for insertion.
* **Front** for deletion.

**Q: Which entities are essential for an Array Representation of a Queue?**

1. An array to hold queue elements.
2. A variable to hold the index of the **front** element.
3. A variable to hold the index of the **rear** element.

**Q: What is the 'next' field of a structure node in a Queue (Linked List implementation)?**

* It stores the address of the next node, holding the next element of the queue.

**Q: Which assertion is mainly associated with the feature of Spooling?**

* Maintenance of a queue of jobs to be printed.

**Q: Where is the root directory of a disk placed?**

* At a fixed location on the system disk.

## Sources

- Deep Dive in C++ (Udemy) – Section 23: Standard Template Library ([PDF notes](../000-Archived/Deep-Dive-in-CPP/23-STL/Section23-STL.pdf))
- Personal STL cheat sheet `CPP_STL.cpp` (formerly in 99_Miscellaneous)

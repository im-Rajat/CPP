#include <iostream>
using namespace std;

class Box {
public:
    int *data;                                  // points to memory on the heap

    Box(int v) { data = new int(v); }

    // Deep copy: make new memory and copy the value.
    // Remove this constructor and the compiler makes a shallow copy:
    // a.data and b.data point to the same memory, so *a.data would print 99,
    // and the destructors would delete that memory twice (crash).
    Box(const Box &other) { data = new int(*other.data); }

    ~Box() { delete data; }
};

int main() {
    Box a(10);
    Box b = a;          // copy constructor
    *b.data = 99;

    cout << *a.data << endl;    // 10
    cout << *b.data << endl;    // 99
    return 0;
}

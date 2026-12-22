#include <iostream>
#include <utility>      // std::move
using namespace std;

// Every function prints its name, so we can see which one runs.
class Box {
public:
    int *data;

    // Constructor
    Box(int v) {
        data = new int(v);
        cout << "constructor " << v << endl;
    }

    // Copy constructor: new object, deep copy
    Box(const Box &other) {
        data = new int(*other.data);
        cout << "copy constructor" << endl;
    }

    // Copy assignment: existing object, free old memory, then deep copy
    Box& operator=(const Box &other) {
        cout << "copy assignment" << endl;
        if (this != &other) {
            delete data;
            data = new int(*other.data);
        }
        return *this;
    }

    // Move constructor: new object, take the pointer, leave the other object empty
    Box(Box &&other) noexcept {
        data = other.data;
        other.data = nullptr;
        cout << "move constructor" << endl;
    }

    // Move assignment: existing object, free old memory, then take the pointer
    Box& operator=(Box &&other) noexcept {
        cout << "move assignment" << endl;
        if (this != &other) {
            delete data;
            data = other.data;
            other.data = nullptr;
        }
        return *this;
    }

    // Destructor: frees the memory (delete on nullptr does nothing)
    ~Box() {
        delete data;
        cout << "destructor" << endl;
    }
};

int main() {
    Box originalBox(10);
    Box copiedBox = originalBox;                // copy constructor
    Box copyTargetBox(1);
    copyTargetBox = originalBox;                // copy assignment
    Box movedBox = std::move(originalBox);      // move constructor (originalBox is empty now)
    Box moveTargetBox(2);
    moveTargetBox = std::move(copiedBox);       // move assignment (copiedBox is empty now)

    cout << (originalBox.data == nullptr) << endl;    // 1
    cout << (copiedBox.data == nullptr) << endl;      // 1
    cout << *copyTargetBox.data << endl;              // 10
    cout << *movedBox.data << endl;                   // 10
    cout << *moveTargetBox.data << endl;              // 10
    return 0;                                         // 5 destructors run here
}

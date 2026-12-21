// Program to understand pointers

#include <iostream>
using namespace std;

int main() {
    int x = 10;

    int* ptr;   // Declaration of an integer pointer
    ptr = &x;   // Initialization with the address of 'x'

    // We can also initialize as int* ptr = &x;

    cout << "x = " << x << endl;        // 10
    cout << "&x = " << &x << endl;      // Address of x
    cout << "ptr = " << ptr << endl;    // Address of x
    cout << "&ptr = " << &ptr << endl;  // Address of ptr
    cout << "*ptr = " << *ptr << endl;  // 10

    int y = *ptr;   // Dereferencing
    cout << "y = " << y << endl;        // 10

    string food = "Pizza";
    string* ptrFood = &food;

    *ptrFood = "Burger";    // Change the value of the pointer
    cout << "food = " << food << endl;   // Burger

    cout << "sizeof(ptr) = " << sizeof(ptr) << endl;    // 8 on 64-bit, 4 on 32-bit
    cout << "sizeof(*ptr) = " << sizeof(*ptr) << endl;    // 4 (size of int datatype)

    // Pointer size will remain same irrespective of datatype
    char *ptrChar;
    cout << "sizeof(ptrChar) = " << sizeof(ptrChar) << endl;    // 8 on 64-bit, 4 on 32-bit
    cout << "sizeof(*ptrChar) = " << sizeof(*ptrChar) << endl;    // 1 (size of char datatype)

    return 0;
}


/* Output (recorded with a 32-bit compiler, so pointers are 4 bytes; a 64-bit build prints 8):

x = 10
&x = 0x62ff00
ptr = 0x62ff00
&ptr = 0x62fefc
*ptr = 10
y = 10
food = Burger
sizeof(ptr) = 4

*/
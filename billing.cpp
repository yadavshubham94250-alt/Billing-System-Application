#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int price, qty;
    int total = 0;

    for(int i = 0; i < n; i++) {
        cin >> price >> qty;
        total += price * qty;
    }

    cout << "Total Bill: Rs " << total;

    return 0;
}
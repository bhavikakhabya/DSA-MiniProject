#include <iostream>
#include <queue>
#include <stack>
#include <map>
#include <vector>
#include <algorithm>
using namespace std;

struct Menu {
    int id, price, complexity;
    string name;
};

struct Node {
    Menu item;
    Node *left, *right;

    Node(Menu m) {
        item = m;
        left = right = NULL;
    }
};

Node* insert(Node* root, Menu m) {

    if (!root)
        return new Node(m);

    if (m.id < root->item.id)
        root->left = insert(root->left, m);
    else
        root->right = insert(root->right, m);

    return root;
}

Menu* search(Node* root, int id) {

    if (!root)
        return NULL;

    if (root->item.id == id)
        return &root->item;

    if (id < root->item.id)
        return search(root->left, id);

    return search(root->right, id);
}

struct Order {
    int id, qty;
    string item;
};

int prepTime(int base, int qSize, int complexity) {
 return base + qSize * complexity;
}
int dynamicPrice(int price, int demand) {
 return (demand > 5) ? price + 50 : price;
}

void allocateTable(vector<int> t, int people) {

    sort(t.begin(), t.end());

    for (int x : t) {
        if (x >= people) {
            cout << "Table Allocated: " << x << endl;
            return;
        }
    }

    cout << "No Table Available\n";
}

int main() {

    cout << "=====================================\n";
    cout << "  WELCOME TO FOODIE RESTAURANT SYSTEM\n";
    cout << "=====================================\n";

    vector<Menu> menu = {
        {1, 250, 3, "Pizza"},
        {2, 150, 2, "Burger"},
        {3, 200, 4, "Pasta"}
    };

    Node* root = NULL;

    for (auto m : menu)
        root = insert(root, m);

    cout << "\n----------- MENU -----------\n";

    for (auto m : menu)
        cout << m.id << ". "
             << m.name
             << " - Rs." << m.price
             << endl;

    map<string, int> stock;

    stock["Cheese"] = 20;
    stock["Bread"] = 10;

    queue<Order> q;

    stack<Order> undo;

    int n;

    cout << "\nHow many orders would you like to place? ";
    cin >> n;

    for (int i = 0; i < n; i++) {

        int id, qty;

        cout << "\nEnter Menu ID: ";
        cin >> id;

        cout << "Enter Quantity: ";
        cin >> qty;

        Menu* found = search(root, id);

        if (found) {

            q.push({100 + i, qty, found->name});

            cout << found->name
                 << " added successfully to your order.\n";
        }

        else {
            cout << "Invalid Menu ID!\n";
        }
    }

    cout << "\n========== ORDER STATUS ==========\n";

    while (!q.empty()) {

        Order o = q.front();
        q.pop();

        undo.push(o);

        cout << "\nPreparing: "
             << o.item << endl;

        stock["Cheese"] -= 2;

        if (stock["Cheese"] < 5)
            cout << "Low Stock Alert!\n";

        cout << "Estimated Prep Time: "
             << prepTime(10, q.size(), 3)
             << " mins\n";
    }

    char choice;

    cout << "\nWould you like to undo last order? (y/n): ";
    cin >> choice;

    if (choice == 'y' && !undo.empty()) {

        cout << "Last Order Cancelled: "
             << undo.top().item
             << endl;

        undo.pop();
    }

    int demand;

    cout << "\nEnter Demand Value (1-10): ";
    cin >> demand;

    cout << "\nChecking Dynamic Pricing...\n";

    cout << "Final Pizza Price: Rs."
         << dynamicPrice(250, demand)
         << endl;

    int people;

    cout << "\nEnter number of people for table booking: ";
    cin >> people;

    cout << "\nFinding best table for you...\n";

    allocateTable({2,4,6,8}, people);

    cout << "\nThank you for visiting Foodie Restaurant!\n";
    cout << "Have a great day :)\n";

    return 0;
}
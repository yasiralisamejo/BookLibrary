class Product {
    constructor(name, price, category) {
        this.name = name;
        this.price = price;
        this.category = category;
    }

    applyDiscount(discountPercentage) {
        this.price -= this.price * (discountPercentage / 100);
    }
}
class Customer {
    #email; // Private property to simulate encapsulation

    constructor(name, email) {
        this.name = name;
        this.#email = email;
        this.orderHistory = [];
    }

    getEmail() {
        return this.#email;
    }

    setEmail(newEmail) {
        this.#email = newEmail;
    }

    placeOrder(products) {
        const orderId = this.orderHistory.length + 1;
        const order = new Order(orderId, this, products);
        this.orderHistory.push(order);
        return order;
    }
}
class Order {
    constructor(orderId, customer, products) {
        this.orderId = orderId;
        this.customer = customer;
        this.products = products;
    }

    calculateTotal() {
        return this.products.reduce((total, product) => total + product.price, 0);
    }
}
class PremiumCustomer extends Customer {
    constructor(name, email, membershipLevel) {
        super(name, email);
        this.membershipLevel = membershipLevel;
    }

    placeOrder(products) {
        let discount = 0;
        if (this.membershipLevel === 'Gold') {
            discount = 20;
        } else if (this.membershipLevel === 'Silver') {
            discount = 10;
        }

        products.forEach(product => product.applyDiscount(discount));
        return super.placeOrder(products);
    }
}
// Creating a Product
const laptop = new Product('Laptop', 1000, 'Electronics');
console.log(laptop);

// Creating a Customer
const ali = new Customer('Ali', 'ali@example.com');
console.log(ali);

// Placing an Order
const order1 = ali.placeOrder([laptop]);
console.log(order1);
console.log(`Order History for ${ali.name}:`, ali.orderHistory);

// Using Inheritance
const premiumLaptop = new Product('Laptop', 1000, 'Electronics');
const sara = new PremiumCustomer('Sara', 'sara@example.com', 'Gold');
const order2 = sara.placeOrder([premiumLaptop]);
console.log(order2);
console.log(`Order History for ${sara.name}:`, sara.orderHistory);

type Value = string | number | boolean;

const formatValue = (value: Value): Value => {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else if (typeof value === "number") {
        return value * 10
    }
    else {
        return !value
    }

}



type Input = string | Array<any>;

const getLength = (value: Input): number => {
    if (typeof value === "string") {
        return value.length;
    }
    else if (Array.isArray(value)) {
        return value.length;
    }
    else {
        return 0;
    }
}



class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`
    }

}



type Item = {
    title: string;
    rating: number;
}

const filterByRating = (items: Item[]): Item[] => {
    return items.filter(item => item.rating >= 4);
}



type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const filterActiveUsers = (users: User[]): User[] => {
    const activeUsers: User[] = [];

    for (let i = 0; i < users.length; i++) {
        if (users[i].isActive) {
            activeUsers.push(users[i])
        }
    }

    return activeUsers;

};



interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (book: Book) => {
    const availability = book.isAvailable ? "Yes" : "No";

    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);

}



type UniqueValue = string | number;

const getUniqueValues = (arr1: UniqueValue[], arr2: UniqueValue[]): UniqueValue[] => {
    const combined: UniqueValue[] = [];

    for (let i = 0; i < arr1.length; i++) {
        let exists = false;
        for (let j = 0; j < combined.length; j++) {
            if (arr1[i] === combined[j]) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            combined.push(arr1[i])
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        let exists = false;
        for (let j = 0; j < combined.length; j++) {
            if (arr2[i] === combined[j]) {
                exists = true;
                break;
            }
        }
        if (!exists) combined.push(arr2[i]);
    }

    return combined;

}



type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

const calculateTotalPrice = (products: Product[]): number => {
    if (products.length === 0) {
        return 0;
    }

    let total = 0;

    for (let i = 0; i < products.length; i++) {
        const product = products[i];

        let discountFactor = 1;
        if (product.discount !== undefined) {
            discountFactor = 1 - product.discount / 100;
        }

        const productTotal = product.price * product.quantity * discountFactor;

        total = total + productTotal;


    }

    return total;
}



// // // // interface Vehicle {
// // // //     brand: string;
// // // //     model: string;
// // // //     pricePerDay: number;

// // // //     rent(days: number): number;
// // // //     calculatePrice(days: number): number;
// // // // }

// // // // class Car implements Vehicle {
// // // //     brand: string;
// // // //     model: string;
// // // //     pricePerDay: number;

// // // //     constructor(brand: string, model: string, pricePerDay: number) {
// // // //         this.brand = brand;
// // // //         this.model = model;
// // // //         this.pricePerDay = pricePerDay;
// // // //     }

// // // //     calculatePrice(days: number): number {
// // // //         return this.pricePerDay * days;
// // // //     }

// // // //     rent(days: number): number {
// // // //         return this.calculatePrice(days);
// // // //     }
// // // // }

// // // // class Motorcycle implements Vehicle {
// // // //     brand: string;
// // // //     model: string;
// // // //     pricePerDay: number;

// // // //     constructor(brand: string, model: string, pricePerDay: number) {
// // // //         this.brand = brand;
// // // //         this.model = model;
// // // //         this.pricePerDay = pricePerDay;
// // // //     }

// // // //     calculatePrice(days: number): number {
// // // //         return this.pricePerDay * 0.9 * days;
// // // //     }

// // // //     rent(days: number): number {
// // // //         return this.calculatePrice(days);
// // // //     }
// // // // }

// // // // class Truck implements Vehicle {
// // // //     brand: string;
// // // //     model: string;
// // // //     pricePerDay: number;

// // // //     constructor(brand: string, model: string, pricePerDay: number) {
// // // //         this.brand = brand;
// // // //         this.model = model;
// // // //         this.pricePerDay = pricePerDay;
// // // //     }

// // // //     calculatePrice(days: number): number {
// // // //         return this.pricePerDay * 1.2 * days;
// // // //     }

// // // //     rent(days: number): number {
// // // //         return this.calculatePrice(days);
// // // //     }
// // // // }

// // // // const car = new Car("BMW", "M8", 1000);
// // // // const motorcycle = new Motorcycle("Yamaha", "R1", 500);
// // // // const truck = new Truck("DAF", "XF", 2000);

// // // // console.log(car.rent(3));
// // // // console.log(motorcycle.rent(3));
// // // // console.log(truck.rent(3));



// // // //3


// // // class Product {
// // //     id: number;
// // //     name: string;
// // //     price: number;
// // //     stock: number;

// // //     constructor(id: number, name: string, price: number, stock: number) {
// // //         this.id = id;
// // //         this.name = name;
// // //         this.price = price;
// // //         this.stock = stock;
// // //     }
// // // }

// // // class Cart {
// // //     items: { product: Product, quantity: number }[] = [];

// // //     addProduct(product: Product, quantity: number): void {
// // //         const item = this.items.find(i => i.product.id === product.id);

// // //         const oldQuantity = item ? item.quantity : 0;

// // //         if (oldQuantity + quantity > product.stock) {
// // //             throw new Error("Omborda mahsulot yetarli emas!");
// // //         }

// // //         if (item) {
// // //             item.quantity += quantity;
// // //         } else {
// // //             this.items.push({ product, quantity });
// // //         }
// // //     }

// // //     removeProduct(id: number): void {
// // //         this.items = this.items.filter(i => i.product.id !== id);
// // //     }

// // //     updateQuantity(id: number, quantity: number): void {
// // //         const item = this.items.find(i => i.product.id === id);

// // //         if (!item) {
// // //             throw new Error("Mahsulot topilmadi!");
// // //         }

// // //         if (quantity <= 0 || quantity > item.product.stock) {
// // //             throw new Error("Miqdor noto'g'ri!");
// // //         }

// // //         item.quantity = quantity;
// // //     }

// // //     calculateTotal(): number {
// // //         return this.items.reduce(
// // //             (sum, item) => sum + item.product.price * item.quantity,
// // //             0
// // //         );
// // //     }
// // // }

// // // class User {
// // //     name: string;
// // //     cart: Cart;

// // //     constructor(name: string) {
// // //         this.name = name;
// // //         this.cart = new Cart();
// // //     }

// // //     addToCart(product: Product, quantity: number): void {
// // //         this.cart.addProduct(product, quantity);
// // //     }
// // // }

// // // class Order {
// // //     userName: string;
// // //     items: { product: Product, quantity: number }[];
// // //     total: number;
// // //     status: string;

// // //     constructor(user: User) {
// // //         if (user.cart.items.length === 0) {
// // //             throw new Error("Savat bo'sh!");
// // //         }

// // //         this.userName = user.name;
// // //         this.items = user.cart.items.map(i => ({
// // //             product: i.product,
// // //             quantity: i.quantity
// // //         }));

// // //         this.total = user.cart.calculateTotal();
// // //         this.status = "Pending";

// // //         for (const item of this.items) {
// // //             item.product.stock -= item.quantity;
// // //         }

// // //         user.cart.items = [];
// // //     }

// // //     updateStatus(status: string): void {
// // //         this.status = status;
// // //     }
// // // }

// // // const phone = new Product(1, "iPhone 15", 1200, 3);
// // // const laptop = new Product(2, "MacBook", 2000, 5);

// // // const user = new User("Ali");

// // // user.addToCart(phone, 2);
// // // user.addToCart(laptop, 1);

// // // console.log("Savat:", user.cart.items);
// // // console.log("Umumiy summa:", user.cart.calculateTotal());

// // // user.cart.updateQuantity(1, 3);

// // // const order = new Order(user);

// // // console.log("Buyurtmachi:", order.userName);
// // // console.log("Buyurtma summasi:", order.total);
// // // console.log("Status:", order.status);

// // // order.updateStatus("Completed");

// // // console.log("Yangi status:", order.status);
// // // console.log("Omborda qolgan iPhone:", phone.stock);
// // // console.log("Savat:", user.cart.items);


// // //4

// // abstract class Person {
// //     name: string;
// //     age: number;

// //     constructor(name: string, age: number) {
// //         this.name = name;
// //         this.age = age;
// //     }

// //     getInfo(): string {
// //         return `Ism: ${this.name}, Yosh: ${this.age}`;
// //     }
// // }

// // class Student extends Person {
// //     studentId: string;
// //     subjects: string[] = [];

// //     constructor(name: string, age: number, studentId: string) {
// //         super(name, age);
// //         this.studentId = studentId;
// //     }

// //     addSubject(subject: string): void {
// //         if (!this.subjects.includes(subject)) {
// //             this.subjects.push(subject);
// //         }
// //     }

// //     override getInfo(): string {
// //         return `${super.getInfo()}, ID: ${this.studentId}, Fanlar: ${this.subjects.join(", ")}`;
// //     }
// // }

// // class Teacher extends Person {
// //     salary: number;
// //     subjects: string[] = [];

// //     constructor(name: string, age: number, salary: number) {
// //         super(name, age);
// //         this.salary = salary;
// //     }

// //     addSubject(subject: string): void {
// //         if (!this.subjects.includes(subject)) {
// //             this.subjects.push(subject);
// //         }
// //     }

// //     override getInfo(): string {
// //         return `${super.getInfo()}, Oylik: ${this.salary}, Fanlar: ${this.subjects.join(", ")}`;
// //     }
// // }

// // class Course {
// //     name: string;
// //     teacher: Teacher | null = null;
// //     students: Student[] = [];

// //     constructor(name: string) {
// //         this.name = name;
// //     }

// //     addStudent(student: Student): void {
// //         const bor = this.students.some(
// //             s => s.studentId === student.studentId
// //         );

// //         if (!bor) {
// //             this.students.push(student);
// //         }
// //     }

// //     removeStudent(studentId: string): void {
// //         this.students = this.students.filter(
// //             s => s.studentId !== studentId
// //         );
// //     }

// //     setTeacher(teacher: Teacher): void {
// //         this.teacher = teacher;
// //     }

// //     getStudents(): Student[] {
// //         return this.students;
// //     }

// //     getCourseInfo(): string {
// //         const teacherName = this.teacher
// //             ? this.teacher.name
// //             : "Tayinlanmagan";

// //         const studentNames = this.students
// //             .map(s => s.name)
// //             .join(", ");

// //         return `Kurs: ${this.name}
// // O'qituvchi: ${teacherName}
// // Talabalar: ${studentNames}`;
// //     }
// // }

// // const student1 = new Student("Anvar", 20, "S101");
// // const student2 = new Student("Malika", 19, "S102");

// // student1.addSubject("JavaScript");
// // student1.addSubject("Node.js");

// // student2.addSubject("HTML");
// // student2.addSubject("CSS");

// // const teacher = new Teacher("Akmal", 35, 8000000);

// // teacher.addSubject("JavaScript");

// // const course = new Course("Full Stack");

// // course.setTeacher(teacher);

// // course.addStudent(student1);
// // course.addStudent(student2);

// // console.log(student1.getInfo());
// // console.log(teacher.getInfo());

// // console.log(course.getCourseInfo());

// // course.removeStudent("S101");

// // console.log("O'chirilgandan keyin:");
// // console.log(course.getCourseInfo());

// // course.addStudent(student2);

// // console.log("Takroriy student qo'shilgandan keyin:");
// // console.log(course.getCourseInfo());


// //5

// class User {
//     id: number;
//     name: string;
//     email: string;

//     constructor(id: number, name: string, email: string) {
//         this.id = id;
//         this.name = name;
//         this.email = email;
//     }
// }

// type TaskStatus = "pending" | "in_progress" | "completed";

// class Customer {
//     id: number;
//     name: string;
//     phone: string;
//     email: string;

//     constructor(id: number, name: string, phone: string, email: string) {
//         this.id = id;
//         this.name = name;
//         this.phone = phone;
//         this.email = email;
//     }
// }

// class Task {
//     id: number;
//     title: string;
//     description: string;
//     customer: Customer;
//     assignedEmployee: Employee | null;
//     status: TaskStatus;

//     constructor(id: number, title: string, description: string, customer: Customer) {
//         this.id = id;
//         this.title = title;
//         this.description = description;
//         this.customer = customer;
//         this.assignedEmployee = null;
//         this.status = "pending";
//     }
// }

// class Employee extends User {
//     tasks: Task[] = [];

//     viewMyTasks(): Task[] {
//         return this.tasks;
//     }

//     changeTaskStatus(taskId: number, status: TaskStatus, crm: CRM): void {
//         crm.changeTaskStatus(taskId, status, this.id);
//     }
// }

// class Admin extends User {
//     crm: CRM;

//     constructor(id: number, name: string, email: string, crm: CRM) {
//         super(id, name, email);
//         this.crm = crm;
//     }

//     createEmployee(id: number, name: string, email: string): Employee {
//         const employee = new Employee(id, name, email);
//         this.crm.addEmployee(employee);
//         return employee;
//     }

//     deleteEmployee(id: number): void {
//         this.crm.removeEmployee(id);
//     }

//     createTask(id: number, title: string, description: string, customer: Customer): Task {
//         const task = new Task(id, title, description, customer);
//         this.crm.createTask(task);
//         return task;
//     }

//     assignTask(taskId: number, employeeId: number): void {
//         this.crm.assignTask(taskId, employeeId);
//     }
// }

// class CRM {
//     employees: Employee[] = [];
//     customers: Customer[] = [];
//     tasks: Task[] = [];

//     addEmployee(employee: Employee): void {
//         if (this.employees.some(e => e.id === employee.id)) {
//             throw new Error("Employee mavjud!");
//         }

//         this.employees.push(employee);
//     }

//     removeEmployee(id: number): void {
//         const employee = this.employees.find(e => e.id === id);

//         if (!employee) {
//             throw new Error("Employee topilmadi!");
//         }

//         this.tasks.forEach(task => {
//             if (task.assignedEmployee?.id === id) {
//                 task.assignedEmployee = null;
//             }
//         });

//         employee.tasks = [];

//         this.employees = this.employees.filter(e => e.id !== id);
//     }

//     addCustomer(customer: Customer): void {
//         this.customers.push(customer);
//     }

//     createTask(task: Task): void {
//         if (this.tasks.some(t => t.id === task.id)) {
//             throw new Error("Task mavjud!");
//         }

//         this.tasks.push(task);
//     }

//     assignTask(taskId: number, employeeId: number): void {
//         const task = this.tasks.find(t => t.id === taskId);
//         const employee = this.employees.find(e => e.id === employeeId);

//         if (!task || !employee) {
//             throw new Error("Task yoki Employee topilmadi!");
//         }

//         if (task.assignedEmployee) {
//             task.assignedEmployee.tasks =
//                 task.assignedEmployee.tasks.filter(t => t.id !== taskId);
//         }

//         task.assignedEmployee = employee;
//         employee.tasks.push(task);
//     }

//     changeTaskStatus(taskId: number, status: TaskStatus, employeeId?: number): void {
//         const task = this.tasks.find(t => t.id === taskId);

//         if (!task) {
//             throw new Error("Task topilmadi!");
//         }

//         if (employeeId !== undefined && task.assignedEmployee?.id !== employeeId) {
//             throw new Error("Bu task sizga biriktirilmagan!");
//         }

//         task.status = status;
//     }

//     getEmployeeTasks(employeeId: number): Task[] {
//         const employee = this.employees.find(e => e.id === employeeId);

//         return employee ? employee.tasks : [];
//     }

//     getCustomerTasks(customerId: number): Task[] {
//         return this.tasks.filter(t => t.customer.id === customerId);
//     }

//     getStatistics() {
//         return {
//             totalEmployees: this.employees.length,
//             totalCustomers: this.customers.length,
//             totalTasks: this.tasks.length,

//             pendingTasks: this.tasks.filter(t => t.status === "pending").length,

//             inProgressTasks: this.tasks.filter(t => t.status === "in_progress").length,

//             completedTasks: this.tasks.filter(t => t.status === "completed").length
//         };
//     }
// }

// const crm = new CRM();

// const admin = new Admin(1, "Sardor", "admin@gmail.com", crm);

// const customer1 = new Customer(101, "Ali", "+998901234567", "ali@gmail.com");

// crm.addCustomer(customer1);

// const employee1 = admin.createEmployee(11, "Anvar", "anvar@gmail.com");
// const employee2 = admin.createEmployee(12, "Malika", "malika@gmail.com");

// const task1 = admin.createTask(501, "Website", "Frontend qilish", customer1);
// const task2 = admin.createTask(502, "Database", "PostgreSQL ulash", customer1);

// admin.assignTask(501, 11);
// admin.assignTask(502, 11);

// employee1.changeTaskStatus(501, "in_progress", crm);
// employee1.changeTaskStatus(502, "completed", crm);

// console.log("Employee tasks:");
// console.log(crm.getEmployeeTasks(11));

// console.log("Customer tasks:");
// console.log(crm.getCustomerTasks(101));

// console.log("CRM Statistics:");
// console.log(crm.getStatistics());

// admin.deleteEmployee(12);

// console.log("Employee o'chirilgandan keyin:");
// console.log(crm.getStatistics());

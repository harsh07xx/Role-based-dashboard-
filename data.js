// data.js — all mock/demo data lives here, kept separate from logic

const APP_DATA = {

  accounts: [
    { email: 'admin1213@gmail.com', pass: 'admin@1213', name: 'Harsh Padher', role: 'Admin' },
    { email: 'user1213@gmail.com', pass: 'User@1213', name: 'John User', role: 'User' }
  ],

  products: [
    { name: 'Laptop', category: 'Electronics' },
    { name: 'Wireless Mouse', category: 'Accessories' },
    { name: 'Mechanical Keyboard', category: 'Accessories' },
    { name: '27" Monitor', category: 'Electronics' },
    { name: 'USB-C Hub', category: 'Accessories' },
    { name: 'HD Webcam', category: 'Electronics' },
    { name: 'Condenser Microphone', category: 'Electronics' },
    { name: 'Noise Cancelling Headphones', category: 'Audio' },
    { name: 'Phone Case', category: 'Mobile' },
    { name: '65W Fast Charger', category: 'Mobile' },
    { name: 'Braided USB Cable', category: 'Mobile' },
    { name: 'HDMI Adapter', category: 'Accessories' },
    { name: '1TB SSD', category: 'Components' },
    { name: '16GB RAM Kit', category: 'Components' },
    { name: 'ATX Motherboard', category: 'Components' },
    { name: 'Quad-Core CPU', category: 'Components' },
    { name: 'Gaming GPU', category: 'Components' },
    { name: '650W Power Supply', category: 'Components' },
    { name: 'Mid Tower Case', category: 'Components' },
    { name: 'CPU Liquid Cooler', category: 'Components' },
    { name: 'Thermal Paste', category: 'Components' },
    { name: 'Case Fan (120mm)', category: 'Components' },
    { name: 'Dust Filter Set', category: 'Components' },
    { name: 'GPU Support Bracket', category: 'Components' },
    { name: 'Monitor Stand', category: 'Accessories' },
    { name: 'Phone Mount', category: 'Mobile' },
    { name: 'Laptop Dock', category: 'Accessories' },
    { name: 'Headphone Holder', category: 'Accessories' },
    { name: 'Cable Organizer', category: 'Accessories' },
    { name: 'Laptop Backpack', category: 'Bags' },
    { name: 'Bluetooth Speaker', category: 'Audio' },
    { name: 'Mechanical Numpad', category: 'Accessories' },
    { name: 'Ergonomic Wrist Rest', category: 'Accessories' },
    { name: 'Portable SSD Enclosure', category: 'Components' },
    { name: 'Surge Protector Strip', category: 'Accessories' }
  ],

  users: [
    { name: 'Harsh Padher', email: 'harsh@example.com', role: 'Admin' },
    { name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'User' },
    { name: 'Priya Singh', email: 'priya@example.com', role: 'User' },
    { name: 'Amit Patel', email: 'amit@example.com', role: 'User' },
    { name: 'Neha Desai', email: 'neha@example.com', role: 'User' },
    { name: 'Vikram Sharma', email: 'vikram@example.com', role: 'Moderator' },
    { name: 'Ananya Verma', email: 'ananya@example.com', role: 'User' },
    { name: 'Rohit Mehta', email: 'rohit@example.com', role: 'User' },
    { name: 'Sneha Joshi', email: 'sneha@example.com', role: 'Moderator' },
    { name: 'Karan Malhotra', email: 'karan@example.com', role: 'User' },
    { name: 'Ishita Rao', email: 'ishita@example.com', role: 'User' },
    { name: 'Aditya Nair', email: 'aditya@example.com', role: 'User' }
  ],

  orders: [
    { id: '#ORD001', date: '2024-12-20', items: 'Laptop', price: '₹45,999', status: 'Delivered' },
    { id: '#ORD002', date: '2024-12-18', items: 'Mouse + Keyboard', price: '₹2,499', status: 'Delivered' },
    { id: '#ORD003', date: '2024-12-15', items: 'USB Hub', price: '₹899', status: 'Delivered' },
    { id: '#ORD004', date: '2024-12-10', items: 'Monitor', price: '₹15,999', status: 'Delivered' },
    { id: '#ORD005', date: '2024-12-05', items: 'Webcam + Microphone', price: '₹3,499', status: 'Cancelled' },
    { id: '#ORD006', date: '2024-11-28', items: 'Headphones', price: '₹4,999', status: 'Delivered' },
    { id: '#ORD007', date: '2024-11-20', items: 'Phone Case', price: '₹499', status: 'Delivered' },
    { id: '#ORD008', date: '2024-11-15', items: 'Charger Set', price: '₹1,999', status: 'Delivered' },
    { id: '#ORD009', date: '2024-11-10', items: 'Bluetooth Speaker', price: '₹2,799', status: 'Pending' },
    { id: '#ORD010', date: '2024-11-02', items: '1TB SSD', price: '₹6,499', status: 'Pending' },
    { id: '#ORD011', date: '2024-10-27', items: 'Laptop Backpack', price: '₹1,599', status: 'Delivered' },
    { id: '#ORD012', date: '2024-10-19', items: 'Wrist Rest + Numpad', price: '₹1,299', status: 'Delivered' }
  ],

  // relative heights (%) for the simple analytics bar chart, one per month
  monthlyTraffic: [
    { label: 'Jul', value: 55 },
    { label: 'Aug', value: 62 },
    { label: 'Sep', value: 48 },
    { label: 'Oct', value: 70 },
    { label: 'Nov', value: 84 },
    { label: 'Dec', value: 100 }
  ]
};

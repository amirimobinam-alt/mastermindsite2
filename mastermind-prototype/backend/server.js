const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors()); // اجازه به فرانت‌اند برای درخواست

// پایگاه داده ساختگی (در پروژه واقعی از MongoDB یا PostgreSQL استفاده کنید)
const products = [
    {
        id: 1,
        name: 'گوشی موبایل اپل iPhone 14',
        price: 45000000, // قیمت مسترمایند
        image: 'https://via.placeholder.com/400x400.png?text=iPhone+14',
        description: 'آیفون ۱۴ با جدیدترین تراشه اپل و دوربین فوق‌العاده.',
        category: 'موبایل',
        competitors: [
            { name: 'فروشگاه الف', price: 44800000, url: '#' },
            { name: 'فروشگاه ب', price: 45200000, url: '#' },
            { name: 'فروشگاه ج', price: 44950000, url: '#' },
        ]
    },
    {
        id: 2,
        name: 'لپ‌تاپ ایسوس ZenBook 14',
        price: 38000000, // قیمت مسترمایند
        image: 'https://via.placeholder.com/400x400.png?text=Asus+ZenBook',
        description: 'لپ‌تاپی سبک و قدرتمند برای کارهای روزمره و حرفه‌ای.',
        category: 'لپ‌تاپ',
        competitors: [
            { name: 'فروشگاه الف', price: 37900000, url: '#' },
            { name: 'فروشگاه ب', price: 38500000, url: '#' },
        ]
    },
    {
        id: 3,
        name: 'هدفون بی‌سیم Sony WH-1000XM5',
        price: 12000000, // قیمت مسترمایند
        image: 'https://via.placeholder.com/400x400.png?text=Sony+Headphones',
        description: 'بهترین نویز کنسلینگ در دنیای هدفون‌ها.',
        category: 'لوازم صوتی',
        competitors: [
            { name: 'فروشگاه الف', price: 11950000, url: '#' },
            { name: 'فروشگاه ج', price: 12100000, url: '#' },
        ]
    }
];

// API برای دریافت تمام محصولات
app.get('/api/products', (req, res) => {
    res.json(products);
});

// API برای دریافت یک محصول با شناسه
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: 'محصول یافت نشد' });
    res.json(product);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const getProduct = async () => {
            const data = await fetchProductById(id);
            setProduct(data);
        };
        getProduct();
    }, [id]);

    if (!product) {
        return <div className="container mx-auto p-4 text-center">در حال بارگذاری...</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                    <img src={product.image} alt={product.name} className="w-full rounded-lg shadow-lg" />
                </div>
                <div className="md:w-1/2">
                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                    <p className="text-gray-700 mb-6">{product.description}</p>
                    
                    {/* بخش قیمت و خرید مسترمایند */}
                    <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                        <p className="text-sm text-green-600 mb-1">قیمت مسترمایند (ضمانت بهترین قیمت)</p>
                        <p className="text-3xl font-bold text-green-700">{product.price.toLocaleString()} تومان</p>
                        <button 
                            onClick={() => addToCart(product)}
                            className="mt-4 w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
                        >
                            افزودن به سبد خرید
                        </button>
                    </div>

                    {/* بخش مقایسه قیمت */}
                    <div className="border rounded-lg p-4">
                        <h2 className="text-xl font-semibold mb-4">مقایسه قیمت در فروشگاه‌های دیگر</h2>
                        {product.competitors.length > 0 ? (
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-right pb-2">فروشگاه</th>
                                        <th className="text-right pb-2">قیمت</th>
                                        <th className="text-center pb-2">خرید</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {product.competitors.map((comp, index) => (
                                        <tr key={index} className="border-b">
                                            <td className="py-2">{comp.name}</td>
                                            <td className="py-2 font-semibold">{comp.price.toLocaleString()} تومان</td>
                                            <td className="py-2 text-center">
                                                <a href={comp.url} target="_blank" rel="noopener noreferrer" className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                                                    خرید
                                                </a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p className="text-gray-500">متاسفانه محصولی برای مقایسه یافت نشد.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
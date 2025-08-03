import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProductById } from '../api/product-api.jsx'; // Đảm bảo đường dẫn đúng

const formatPrice = (priceStr) => {
    const number = typeof priceStr === 'string'
        ? parseInt(priceStr.replace(/\./g, ''), 10)
        : Number(priceStr);
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0
    }).format(number);
};

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        getProductById(id)
            .then(data => setProduct(data))
            .catch(error => {
                console.error('Error fetching product:', error);
                setProduct(null);
            });
    }, [id]);

    if (!product) return <p>Loading or product not found...</p>;

    return (
        <div className="container mt-4">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p className="text-muted text-decoration-line-through">
                {formatPrice(product.price)}
            </p>
            <p className="fw-bold text-danger">
                {formatPrice(product.currentPrice)}
            </p>
            <img
                src={product.image || 'https://via.placeholder.com/300'}
                alt={product.name}
            />
            <br />
            <Link to={`/EditProduct/${product.id}`} className="btn btn-primary mt-3">
                Edit
            </Link>
            <Link to="/" className="btn btn-secondary mt-3 ms-2">
                Back to List
            </Link>
        </div>
    );
}

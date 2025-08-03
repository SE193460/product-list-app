// ProductList.jsx
import { useEffect, useState } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import './ProductList.css'; // Nếu có style riêng
import { getAllProducts } from "../api/product-api";
const formatPrice = (priceStr) => {
    if (typeof priceStr === 'string') {
        priceStr = priceStr.replace(/\./g, '');
    }
    const number = Number(priceStr);
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0
    }).format(number);
};


export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        getAllProducts()
            .then((data) => {

                setProducts(data);
            })
            .catch(() => {
                setError("Không thể tải danh sách sản phẩm.");
            });
    }, []);

    if (error) return <p className="text-danger text-center mt-4">{error}</p>;

    return (
        <div>
            <h2 className="text-center mb-4">Product List</h2>
            <Row className="g-4">
                {products.map(product => (
                    <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
                        <Card className="h-100">
                            <Card.Img
                                variant="top"
                                src={product.image}
                                style={{ objectFit: 'cover', height: '200px', cursor: 'pointer' }}
                                onClick={() => navigate(`/product/${product.id}`)}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="text-danger fw-semibold">{product.name}</Card.Title>
                                <Card.Text className="text-secondary small">{product.description}</Card.Text>
                                <Card.Text className="text-muted text-decoration-line-through mb-1">
                                    {formatPrice(product.price)}
                                </Card.Text>
                                <Card.Text className="fw-bold text-danger mb-2">
                                    {formatPrice(product.currentPrice)}
                                </Card.Text>
                                <Button
                                    variant="danger"
                                    className="mt-auto"
                                    onClick={() => navigate(`/product/${product.id}`)}
                                >
                                    View Details
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

        </div>
    );
}

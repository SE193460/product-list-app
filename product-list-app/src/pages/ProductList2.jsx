import { useEffect, useState } from "react";
import { Button, Table, Modal, Alert } from "react-bootstrap";
import { TrashFill, PencilFill } from "react-bootstrap-icons";
import { getAllProducts, deleteProduct } from "../api/product-api"; // <- API bạn có sẵn
import { useNavigate } from "react-router-dom";

export default function ProductList2() {
    const [products, setProducts] = useState([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [showAlert, setShowAlert] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getAllProducts()
            .then(data => {

                setProducts(data);
            })
            .catch(() => {
                alert("Lỗi khi tải sản phẩm.");
            });
    }, []);

    const formatPrice = (price) => {
        let number;

        if (typeof price === 'string') {
            number = parseInt(price.replace(/\./g, ''), 10);
        } else if (typeof price === 'number') {
            number = price;
        } else {
            return 'N/A'; // hoặc trả về 0, hoặc throw Error tùy bạn
        }

        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
            maximumFractionDigits: 0
        }).format(number);
    };


    const handleDeleteConfirm = () => {
        deleteProduct(selectedId)
            .then(() => {
                setProducts(prev => prev.filter(p => p.id !== selectedId));
                setShowAlert(true);
                setTimeout(() => setShowAlert(false), 3000);
            })
            .catch(err => console.error("Delete failed", err));
        setConfirmOpen(false);
    };

    return (
        <div className="container my-4">
            <h3>Product List</h3>
            <Button href="/Add" className="mb-3">Add New Product</Button>

            {showAlert && (
                <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
                    Product deleted successfully
                </Alert>
            )}

            <Table bordered hover>
                <thead className="table-light">
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Current Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product, index) => (
                        <tr
                            key={product.id}
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/product/${product.id}`)}
                        >
                            <td>{index + 1}</td>
                            <td>{product.name}</td>
                            <td>{product.description}</td>
                            <td><s>{formatPrice(product.price)}</s></td>
                            <td className="text-danger">{formatPrice(product.currentPrice)}</td>
                            <td onClick={(e) => e.stopPropagation()}>
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    className="me-2"
                                    onClick={() => navigate(`/EditProduct/${product.id}`)}
                                >
                                    <PencilFill />
                                </Button>
                                <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={() => {
                                        setSelectedId(product.id);
                                        setConfirmOpen(true);
                                    }}
                                >
                                    <TrashFill />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* Modal xác nhận xóa */}
            <Modal show={confirmOpen} onHide={() => setConfirmOpen(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Deletion</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure you want to delete this product?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button>
                    <Button variant="danger" onClick={handleDeleteConfirm}>Delete</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

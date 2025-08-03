import { useState } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../api/product-api"; // bạn cần có hàm này

export default function AddProduct() {
    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        currentPrice: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const validate = () => {
        if (!form.name || !form.description || !form.price || !form.currentPrice) {
            return "All fields are required.";
        }
        if (form.name.trim().split(" ").length < 2) {
            return "Product name must have more than 1 word.";
        }
        if (isNaN(form.price) || Number(form.price) <= 0) {
            return "Price must be a positive number.";
        }
        if (isNaN(form.currentPrice) || Number(form.currentPrice) <= 0) {
            return "Current price must be a positive number.";
        }
        return "";
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validate();
        if (err) {
            setError(err);
            return;
        }

        try {
            await createProduct({
                ...form,
                price: Number(form.price),
                currentPrice: Number(form.currentPrice)
            });
            setSuccess(true);
            setTimeout(() => navigate("/product-list-2"), 1000); // đổi URL nếu khác
        } catch (err) {
            setError("Failed to create product.");
        }
    };

    return (
        <Container className="mt-4">
            <h2>Add New Product</h2>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">Product created successfully!</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Product Name</Form.Label>
                    <Form.Control
                        type="text"
                        name="name"
                        placeholder="Enter name"
                        value={form.name}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="description">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                        type="text"
                        name="description"
                        placeholder="Enter description"
                        value={form.description}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="price">
                    <Form.Label>Original Price</Form.Label>
                    <Form.Control
                        type="number"
                        name="price"
                        placeholder="Enter price"
                        value={form.price}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="currentPrice">
                    <Form.Label>Current Price</Form.Label>
                    <Form.Control
                        type="number"
                        name="currentPrice"
                        placeholder="Enter current price"
                        value={form.currentPrice}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Add Product
                </Button>
            </Form>
        </Container>
    );
}

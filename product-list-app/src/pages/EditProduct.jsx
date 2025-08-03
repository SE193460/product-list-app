import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    Container,
    Form,
    Button,
    Alert,
    Spinner
} from "react-bootstrap";
import { getProductById, updateProduct } from "../api/product-api"; // bạn cần tạo hàm này

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        getProductById(id)
            .then(data => setForm(data))
            .catch(() => setError("Failed to load product data."));
    }, [id]);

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
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validate();
        if (err) return setError(err);

        try {
            await updateProduct(id, {
                ...form,
                price: Number(form.price),
                currentPrice: Number(form.currentPrice)
            });
            setSuccess(true);
            setTimeout(() => navigate(`/product/${id}`), 1000);
        } catch (err) {
            setError("Failed to update product.");
        }
    };

    if (!form) {
        return (
            <Container className="mt-4">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </Container>
        );
    }

    return (
        <Container className="mt-4" style={{ maxWidth: "600px" }}>
            <h3>Edit Product</h3>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">Updated successfully!</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Product Name</Form.Label>
                    <Form.Control
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                        type="text"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Original Price</Form.Label>
                    <Form.Control
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Current Price</Form.Label>
                    <Form.Control
                        type="number"
                        name="currentPrice"
                        value={form.currentPrice}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Button type="submit" variant="success">Save</Button>
                <Button variant="secondary" className="ms-2" onClick={() => navigate(-1)}>Cancel</Button>
            </Form>
        </Container>
    );
}

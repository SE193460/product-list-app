import { Button } from "react-bootstrap"
import ProductList2 from "../pages/ProductList2.jsx"
import Home from "../pages/ProductList.jsx"
import { useNavigate } from "react-router-dom"

export default function Navbar() {
    const navigate = useNavigate();
    return (
        <>
            <Button onClick={() => navigate('/')} color="primary" style={{ margin: "10px" }}>Home</Button>
            <Button onClick={() => navigate('/product-list-2')} style={{ margin: "10px" }}>Product List 2</Button>

        </>
    )
}
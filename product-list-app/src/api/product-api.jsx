const apiUrl = import.meta.env.VITE_API_URL;
import axios from 'axios';
export const getAllProducts = async () => {
    try {
        const response = await axios.get(apiUrl)
        return response.data
    } catch (e) {
        console.log(e.toString())
    }
}
export const getProductById = async (id) => {
    try {
        const response = await axios.get(`${apiUrl}/${id}`)
        return response.data
    } catch (e) {
        console.log(e.toString())
    }
}
export const createProduct = async (product) => {
    try {
        const response = await axios.post(apiUrl, product)
        return response.data
    } catch (e) {
        console.log(e.toString())
    }
}
export const updateProduct = async (id, product) => {
    try {
        const response = await axios.put(`${apiUrl}/${id}`, product)
        return response.data
    } catch (e) {
        console.log(e.toString())
    }
}
export const deleteProduct = async (id) => {
    try {
        const response = await axios.delete(`${apiUrl}/${id}`)
        return response.data
    } catch (e) {
        console.log(e.toString())
    }
}
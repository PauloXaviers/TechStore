import axios from "axios";

export const getProducts = async () => {
  try {
    const products = await axios.get("http://localhost:3000/products");
    if (products.status !== 200) {
      alert("Erro ao obter produtos");
      return;
    }
    return products.data;
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};

export const getProduct = async (id) => {
  try {
    const product = await axios.get(`http://localhost:3000/products/${id}`);
    if (product.status !== 200) {
      alert("Erro ao obter produto");
      return;
    }
    return product.data;
  } catch (error) {
    alert(error.message);
    console.log(error);
    return;
  }
};

export const purshaceProduct = async (product) => {
  try {
    const purshace = await axios.post("http://localhost:3000/orders", product, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return purshace.status === 200 || purshace.status === 201;
  } catch (error) {
    console.log(error);
    return false;
  }
};

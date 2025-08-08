import axios from "axios";

const fetchProduct = async (filter) => {
  console.log("thien toi pro services");
  const res = await axios.get("http://localhost:3000/products/get-all", {
    params: filter,
  });
  return res.data;
};

const create = async (data) => {
  console.log("data", JSON.stringify(data));
  const res = await axios.post("http://localhost:3000/products/create", data);
  console.log("res create", res);
  return res;
};

const getDetails = async (id) => {
  console.log("toi service detail");
  const res = await axios.get(`http://localhost:3000/products/details/${id}`);
  console.log("details ", res);
  return res.data;
};

const updateProduct = async (id, data) => {
  const res = await axios.put(
    `http://localhost:3000/products/update/${id}`,
    data
  );
  return res.data;
};

const productServices = {
  fetchProduct,
  create,
  getDetails,
  updateProduct,
};
export default productServices;

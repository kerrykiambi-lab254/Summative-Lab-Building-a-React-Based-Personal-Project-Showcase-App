const parseJson = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.message || 'Failed to fetch product data');
  }
  return data;
};

const requestOptions = (method, body) => ({
  method,
  headers: {
    'Content-Type': 'application/json',
  },
  body: body ? JSON.stringify(body) : undefined,
});

export const fetchProducts = async () => {
  const response = await fetch('/api/products');
  return parseJson(response);
};

export const fetchProduct = async (id) => {
  const response = await fetch(`/api/products/${id}`);
  return parseJson(response);
};

export const createProduct = async (product) => {
  const response = await fetch('/api/products', requestOptions('POST', product));
  return parseJson(response);
};

export const updateProduct = async (id, updates) => {
  const response = await fetch(`/api/products/${id}`, requestOptions('PATCH', updates));
  return parseJson(response);
};

export const deleteProduct = async (id) => {
  const response = await fetch(`/api/products/${id}`, requestOptions('DELETE'));
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.message || 'Failed to delete product');
  }
  return true;
};

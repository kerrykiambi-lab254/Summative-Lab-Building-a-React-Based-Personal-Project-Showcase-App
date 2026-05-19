import sampleProducts from '../data/sampleProducts';

const STORAGE_KEY = 'products';
const initializeStorage = () => {
  if (!window.localStorage.getItem(STORAGE_KEY)) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));
  }
};

const readProducts = () => {
  initializeStorage();
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    console.error('Unable to parse stored products:', error);
    return [];
  }
};

const writeProducts = (products) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  return products;
};

const createJsonResponse = (payload, status = 200) => {
  const body = status === 204 ? null : JSON.stringify(payload);
  return new Response(body, {
    status,
    headers: status === 204 ? {} : {
      'Content-Type': 'application/json',
    },
  });
};

const parseRequestBody = async (request) => {
  try {
    return await request.json();
  } catch {
    return null;
  }
};

const createUrl = (request) => {
  const base = window.location.origin || 'http://localhost';
  return new URL(request.url, base);
};

const handleRequest = async (request) => {
  const url = createUrl(request);
  const pathname = url.pathname;
  const method = request.method.toUpperCase();

  if (pathname === '/api/products' && method === 'GET') {
    return createJsonResponse(readProducts());
  }

  if (pathname === '/api/products' && method === 'POST') {
    const body = await parseRequestBody(request);
    const products = readProducts();
    const nextId = products.length > 0 ? Math.max(...products.map((item) => item.id)) + 1 : 1;
    const newProduct = {
      id: nextId,
      ...body,
    };
    writeProducts([...products, newProduct]);
    return createJsonResponse(newProduct, 201);
  }

  const productIdMatch = pathname.match(/^\/api\/products\/(\d+)$/);
  if (productIdMatch) {
    const id = Number(productIdMatch[1]);
    const products = readProducts();
    const product = products.find((item) => item.id === id);

    if (method === 'GET') {
      return product
        ? createJsonResponse(product)
        : createJsonResponse({ message: 'Product not found' }, 404);
    }

    if (method === 'PATCH' || method === 'PUT') {
      if (!product) {
        return createJsonResponse({ message: 'Product not found' }, 404);
      }
      const body = await parseRequestBody(request);
      const updated = { ...product, ...body };
      writeProducts(products.map((item) => (item.id === id ? updated : item)));
      return createJsonResponse(updated);
    }

    if (method === 'DELETE') {
      if (!product) {
        return createJsonResponse({ message: 'Product not found' }, 404);
      }
      writeProducts(products.filter((item) => item.id !== id));
      return createJsonResponse({}, 204);
    }
  }

  return createJsonResponse({ message: 'Endpoint not found' }, 404);
};

const installMockApi = () => {
  if (window.__mockApiInstalled) return;
  window.__mockApiInstalled = true;

  initializeStorage();
  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    const request = input instanceof Request
      ? input
      : {
          url: input,
          method: (init?.method || 'GET').toUpperCase(),
          async json() {
            if (!init?.body) return null;
            return JSON.parse(init.body);
          },
        };
    const url = createUrl(request);

    if (url.pathname.startsWith('/api/products')) {
      return handleRequest(request);
    }

    return originalFetch(input, init);
  };
};

export default installMockApi;

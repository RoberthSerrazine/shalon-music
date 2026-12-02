type Product = {
  name: string;
  variant?: string;
  price?: number | null;
};

type Catalog = {
  store: {
    name: string;
    instagram: string;
    whatsapp: string;
  };
  categories: Array<{
    id: string;
    name: string;
    items: Product[];
  }>;
};

// A camada TypeScript fica pronta para evoluirmos a interface.
// O protótipo atual usa static/js/app.js para rodar sem build obrigatório.
export {};

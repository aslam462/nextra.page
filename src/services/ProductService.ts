// services/ProductService.ts
import { ServiceBase } from './ServiceBase';

export class ProductService extends ServiceBase {

  // Fetch all products
  static getProducts = async () => {
    try {
      const productResp = await fetch(this.getUrl('/products'), {
        next: {
          revalidate: 60 * 60, // cache for 1 hour
        },
      });
      const products = await productResp.json();
      return products;
    } catch (error) {
      console.error('fetching error', error);
    }
  };

  // Fetch product by ID
  static getProductById = async (id: number) => {
    try {
      const productResp = await fetch(this.getUrl(`/products/${id}`));
      const product = await productResp.json();
      return product;
    } catch (error) {
      console.error('fetching error', error);
    }
  };
}

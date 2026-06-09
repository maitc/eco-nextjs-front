import { JSX } from "react/jsx-runtime"
import ProductCard from "./productCard"
import { ProductType } from "@/types/product.type"

type Props = {
	products: ProductType[]
}


const ProductGrid = ({products}: Props): JSX.Element => {
	if (!products.length) {
    return (
      <p>
        No hay productos disponibles
      </p>
    )
  }

	return (
		<div className="grid grid-cols-2 sm:grid-cols-3">
			{products.map((product: any) => (
        <ProductCard product={product} />
      ))}
		</div>
	)
}

export default ProductGrid
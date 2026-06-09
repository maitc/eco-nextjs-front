import { ProductType } from "@/types/product.type"
import { JSX } from "react/jsx-runtime"

type Props = {
  product: ProductType
}


const ProductCard = ({product}: Props): JSX.Element => {
	const {title, subtitle, price, inStock, discount} = product

    return (
			<div className="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4 bg-white ...">
					<div className="space-y-2 text-center sm:text-left">
							<div className="space-y-0.5">
							<p className="text-lg font-semibold text-black">{title}</p>
							<p className="font-medium text-gray-500">{subtitle}</p>
							</div>
							<button className="border-purple-200 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 ...">
							Agregar al carrito
							</button>
					</div>
			</div>
    )
}

export default ProductCard
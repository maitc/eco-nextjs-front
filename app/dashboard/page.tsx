import SearchInput from "@/components/SearchInput";
import getData from "../services/products.service";
import ProductGrid from "@/components/productGrid";

export default async function Page() {
  const products = await getData()

  return (
    <div>
			<SearchInput />
      <ProductGrid products={products}/>
    </div>
  )
}
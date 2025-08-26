import { useAppContext } from '../context/AppContext.jsx'
import { useParams } from 'react-router-dom'
import { categories } from '../assets/assets.js'
import ProductCard from '../components/ProductCard.jsx'

const ProductCategory = () => {
    const { products } = useAppContext()
    const { category } = useParams()

    const searchCategory = categories.find((item) => item.path.toLowerCase() === category)

    const filterProducts = products.filter((product) => product.category.toLowerCase() === category)
    return (
        <div className='mt-16'>
            {searchCategory && (
                <div className="flex flex-col items-end w-max">
                    <p className='text-2xl font-medium'>{searchCategory.text.toLowerCase()}</p>
                    <div className="w-16 h-0.5 bg-primary rounded-full"></div>
                </div>
            )}
            {
                filterProducts.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-6 lg:grid-cols-5 mt-6">
                        {filterProducts.map((product)=>(
                            <ProductCard key={product._id} products={product}/>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-[40vh]">
                        <p className='text-2xl font-medium text-primary'>No Products found in {category} category.</p>
                    </div>
                )
            }
        </div>
    )
}

export default ProductCategory

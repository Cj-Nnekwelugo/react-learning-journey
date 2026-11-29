function StoreList() {
   return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {
                products.map(product => (
                    <StoreItem 
                        key={product.id}
                        title={product.title}
                        price={product.price}
                        image={product.image}
                    />
                ))
            }
        </div>
   )
}

export default StoreList;
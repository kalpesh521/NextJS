
import { useSearchParams } from 'next/navigation'
import React from 'react'

function ProductList() {
    const searchParams = useSearchParams();
    const pages = searchParams.getAll('pages');
    const categories = searchParams.get('category');
    console.log("Pages :", pages);
    console.log("categories:",categories);
    return (
        <div> 
            <h1>page : {pages}</h1>
            <h1>category : {categories}</h1>
        </div>
    )
}

export default ProductList
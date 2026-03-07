// search params = {category: "electronics", sort: "desc"}
// http://localhost:3000/products?category=sports&sort=2

const Products = async ({ searchParams }) => {
    const search = await searchParams;
    console.log(search);

    const category = search?.category;
    const sort =  search?.sort;
    return (
        <>
            <h1>category = {category || "No category"}</h1>
            <h1>sort = {sort || "No sort"}</h1>
        </>
    )
}

export default Products;
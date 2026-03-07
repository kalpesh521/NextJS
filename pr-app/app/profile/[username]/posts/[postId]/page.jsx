// "use client";
const SingleProfile= async ( prop )=>{
    const user = await prop.params;
    // const user =  use(prop.params)  ;
    // use is a hook that is used to fetch the data from the server in client side component where we can't use async await or fetch directly.
    console.log(user);
    return (
        <h1>user =  {user.username }, posts = {user.postId}</h1>
    )
    
}

export default SingleProfile;
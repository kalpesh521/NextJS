const SingleProfile= async ( prop )=>{
    const user = await prop.params;
    console.log(user);
    return (
        <h1>user =  {user.username }, posts = {user.postId}</h1>
    )
    
}

export default SingleProfile;
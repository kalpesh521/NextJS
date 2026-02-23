const SingleProfile= async ( prop )=>{
    const user = await prop.params;
    console.log(user);
    return (
        <h1> user = {user.username}</h1>
    )
    
}

export default SingleProfile;
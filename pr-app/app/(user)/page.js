import  Image from "next/image";
const Home = ()=>{
    return (
        <>
            <h1>Welcome to Volta.ai</h1>
            <Image src="/solar-panel.webp" alt="Volta.ai" width={100} height={100} />
        </>
    )
}

export default Home;
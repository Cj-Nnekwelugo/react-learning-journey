import HeaderNav from "../components/HeaderNav";

function HomePage() {
    return (

       
        <div className="bg-blue-800 text-2xl *:text-white">
            <HeaderNav />
            <h1 className="text-white">Home Page</h1>
            <p className="text-white ">Welcome to the home page!</p>
        </div>
    );
}

export default HomePage;
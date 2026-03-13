import PageVisits from "../../components/Visits/Visits";

const Home = () => {
    return (
        <div className="px-5 py-3 font-light">
            <p className="text-5xl">Welcome to my site</p>

            <PageVisits />
        </div>
    )
}

export default Home;
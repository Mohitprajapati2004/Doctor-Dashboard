import Nav from "../component/Nav"
import Table from "../component/Table"
import Card from "../component/card"

function Dashboard(){
    return(
        <>
        <h1 className="text-[#9C9C9C] font-bold font-sans">Affiliate → Dashboard</h1>
        <Nav />
        <Card />
        <Table />
        </>
    )
}
export default Dashboard
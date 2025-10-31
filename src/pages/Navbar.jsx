import { Link } from "react-router-dom"
import { useContext } from "react"
import { WatchListContext } from "../context/WatchListContext"

function Navbar()
{
    const {watchList} = useContext(WatchListContext);
    return(
    <nav className="bg-gray-900 fixed w-full top-0 z-10  text-white flex justify-between p-4">
        <Link className="text-xl font-bold" to="/">Movie App</Link>
        <Link className="text-xl" to="/watchlist">Watchlist({watchList.length})
        </Link>
    </nav>
    )
}
export default Navbar
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { useContext } from "react"
import { WatchListContext } from "../context/WatchListContext"

function Moviecard({movie}){
   const {toggleWatchList,watchList } = useContext(WatchListContext)
   const inWatchList = watchList.some(m => m.id == movie.id)
    return(
        <div className="bg-gray-800 p-4 rounded-lg shadow-md text-white relative">
<img className="w-full h-60 object-contain rounded-sm" src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}alt={movie.title}/>
<h3 className="text-lg font-bold">{movie.title}</h3>
<p className="text-sm text-gray-400">{movie.release_date}</p>
<button className="absolute top-2 right-2 text-red-500 text-xl" onClick={() => toggleWatchList(movie)}>
{inWatchList ? <FaHeart /> : <FaRegHeart />}</button>
        </div>
    )
}
export default Moviecard
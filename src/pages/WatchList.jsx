import { useContext, useState } from "react"
import GenreFilter from "../components/GenreFilter"
import Moviecard from "../components/Moviecard"
import { WatchListContext } from "../context/WatchListContext"

function WatchList()
{
    const {watchList , genreList} = useContext(WatchListContext)
    const [search,setSearch] = useState("")
    const [selectedGenre, setSelectedGenre] = useState("")

    function handleSearch(event)
    {
        setSearch(event.target.value)
    }

    const filterMovies = watchList.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))
    .filter(movie =>
    {
        return !selectedGenre || movie.genre_ids.includes(Number(selectedGenre))
    })
    return(
        <div className="p-4 pt-16 ">
            <input className="p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white
            fixed top-16 left-1/2 transform -translate-x-1/2 z-10" type="text" placeholder="Search Movies" onChange={handleSearch}></input>
            <div className="mt-16 flex justify-center">
                <GenreFilter genreList={genreList} setSelectedGenre={setSelectedGenre}/>
            </div>
            <div className="movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
                {filterMovies.map(function (movie) {
                    return <Moviecard key={movie.id} movie={movie} />
                })}
            </div>
            </div>
           
    )
}
export default WatchList 
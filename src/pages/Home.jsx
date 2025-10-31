import { useEffect, useState } from "react"
import Moviecard from "../components/Moviecard"
// const movies = [
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     },
//     {
//         poster:"https://tse4.mm.bing.net/th/id/OIP.X0ysdJT0dMSfYYYYzXFnCgHaLH?pid=Api&P=0&h=220" ,
//         title:"The George" ,
//         release_date: "2025-02-13"
//     }
// ]
function Home() {
    const [movies, setMovies] = useState([])
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState("")
    
    useEffect(() => {
        let url = `https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=52f4aeffa168276f29d633798a79ed6f`
        if (search) {
            url = `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=52f4aeffa168276f29d633798a79ed6f`
        }
        fetch(url)
            .then((res) => res.json())
            .then((data) => setMovies(data.results))
    }, [page, search])
    function handlePrevpage() {
        setPage((prev) => prev - 1)
    }
    function handleNextpage() {
        setPage((prev) => prev + 1)
    }
    function handleSearch(event) {
        setSearch(event.target.value)
    }
    return (
        <div className="p-4 pt-16 ">
            <input onChange={handleSearch} className="p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white
            fixed top-16 left-1/2 transform -translate-x-1/2 z-10" type="text" placeholder="Search Movies"></input>
            <div className="movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
                {movies.map(function (movie) {
                    return <Moviecard key={movie.id} movie={movie} />
                })}
            </div>
            <div className="pagination-container flex justify-between mt-5">
                <button disabled={page == 1} onClick={handlePrevpage} className="bg-gray-700 rounded-md py-2 px-4 text-white">Prev</button>
                <button onClick={handleNextpage} className="bg-gray-700 rounded-md py-2 px-4 text-white">Next</button>
            </div>
        </div>
    )
}
export default Home
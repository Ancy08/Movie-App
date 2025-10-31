function GenreFilter({ genreList, setSelectedGenre}) {

    return (
        <div>
            <select className="p-2 mb-4 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white border rounded-md "onChange={(e) =>{setSelectedGenre(e.target.value)}} >
                <option value="">All Genres</option>
                {genreList.map((genre) => {
                    return(<option key={genre.id} value={genre.id}>{genre.name}</option>)
                })}  
            </select>
        </div>
    )
}
export default GenreFilter
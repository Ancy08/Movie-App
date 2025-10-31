import { createContext, useState, useEffect } from "react";
import WatchList from "../pages/WatchList";

export const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
    const [watchList, setWatchList] = useState([]);
    const [genreList, setGenreList] = useState("")
    useEffect(() => {
        let url = `https://api.themoviedb.org/3/genre/movie/list?api_key=52f4aeffa168276f29d633798a79ed6f`
        fetch(url)
            .then((res) => res.json())
            .then((data) => setGenreList(data.genres || []))
    }, [])

    const toggleWatchList = (movie) => {
        const index = watchList.findIndex((m) => m.id === movie.id);

        if (index === -1) {
            setWatchList([...watchList, movie]);
        } else {
            setWatchList([
                ...watchList.slice(0, index),
                ...watchList.slice(index + 1),
            ]);
        }
    }

    return (
        <WatchListContext.Provider value={{ watchList, toggleWatchList, genreList}}>
            {children}
        </WatchListContext.Provider>
    );
}

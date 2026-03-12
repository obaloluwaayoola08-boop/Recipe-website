import { useState } from "react";
import "./SearchComponent.css"
const SearchComponent = () => {
    return (
        <div className="search-wrapper">
            <div className="right-part">
                <h3 className="discover">Discover, Create, Share</h3>
                <h5>Check our most popular recipes of the week</h5>
            </div>
            <div className="left-part">
                <button className="search-btn">View all</button>
            </div>

        </div>

    );



}
export default SearchComponent 
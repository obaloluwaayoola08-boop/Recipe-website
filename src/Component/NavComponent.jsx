import { useEffect } from "react";
import './NavComponent.css';
import { FaFacebookF } from "react-icons/fa6"
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";

const NavComponent = () => {
    return (
        <nav className="nav-wrapper">
            <h1 className="nav-logo">Recipe App</h1>
            <ul className="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#">Recipes</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
            <div className="nav-socials">
                <a href=""><FaFacebookF /></a>
                <a href=""><FaSquareXTwitter /></a>
                <a href=""><FaInstagramSquare /></a>
            </div>
        </nav>
    );



}
export default NavComponent;    
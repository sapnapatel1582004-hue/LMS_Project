import React from "react";
import { assets, dummyEducatorData } from "../../assets/assets";
import { UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import Logger from "../Logger";
const Navbar = () => {
	const educatorData = dummyEducatorData;
	const { user } = useUser();
	return (
		<div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-500 py-3">
			<Link to="/">
				 <img
				  onClick={() => navigate('/')}
				  src={assets.logo}
				  alt="Logo"
				  className="w-40 sm:w-40 lg:w-44 h-auto cursor-pointer hidden dark:block"
				/>
				<img
				  onClick={() => navigate('/')}
				  src={assets.logo_dark}
				  alt="Logo Dark"
				  className="w-40 sm:w-40 lg:w-44 h-auto cursor-pointer dark:hidden"
				/>
			</Link>

			<div className="flex items-center gap-5 text-gray-500 relative">
				<div className="hidden md:block">
					<Logger />
				</div>
				<p>Hi! {user ? user.fullName : "Developers"} </p>
				{user ? (
					<UserButton />
				) : (
					<img className="max-w-8" src={assets.profile_img} alt="profile_img" />
				)}
			</div>
		</div>
	);
};

export default Navbar;

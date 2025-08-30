import React from "react";
import Footer from "./student/Footer";
import { useClerk, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const About = () => {
	const { user } = useUser();
	const { openSignIn } = useClerk();
	
	return (
		<>
			<div className="w-full mx-auto px-4 sm:px-6 py-12 bg-gradient-to-b from-cyan-100/40 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
				<h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 dark:text-white mb-6">
					About Smart LMS
				</h1>
				<p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 text-center mb-8 px-2">
					Empowering learners and educators with a seamless online learning
					experience.
				</p>

				<div className="p-6 sm:p-8 rounded-lg shadow-lg mb-8 bg-white dark:bg-gray-800 transition-colors duration-300">
					<h2 className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-white mb-4">
						Our Mission
					</h2>
					<p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
						At Smart LMS, we strive to make education accessible and engaging
						for everyone. Our platform bridges the gap between students and
						educators by providing high-quality courses, interactive learning
						tools, and an intuitive user experience.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div className="p-6 border rounded-lg shadow-md text-center bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
						<h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-white">
							📚 Quality Courses
						</h3>
						<p className="text-gray-600 dark:text-gray-300 mt-2 text-sm sm:text-base">
							Learn from expert educators through well-structured and engaging
							courses.
						</p>
					</div>
					<div className="p-6 border rounded-lg shadow-md text-center bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
						<h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-white">
							🚀 Interactive Learning
						</h3>
						<p className="text-gray-600 dark:text-gray-300 mt-2 text-sm sm:text-base">
							Our platform includes real-time progress tracking, quizzes, and
							hands-on projects.
						</p>
					</div>
					<div className="p-6 border rounded-lg shadow-md text-center bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
						<h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-white">
							🌍 Global Access
						</h3>
						<p className="text-gray-600 dark:text-gray-300 mt-2 text-sm sm:text-base">
							Learn anytime, anywhere, on any device with a seamless experience.
						</p>
					</div>
				</div>

				<div className="mt-12 text-center">
					<h2 className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-white mb-4">
						Join Smart LMS Today
					</h2>
					<p className="text-gray-600 dark:text-gray-300 mb-6 text-sm sm:text-base px-2">
						Whether you're a student looking to enhance your skills or an
						educator wanting to share knowledge, Smart LMS is the perfect
						platform for you.
					</p>

					{user ? (
						<Link
							to="/"
							className="px-5 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 text-sm sm:text-base"
						>
							Get Started
						</Link>
					) : (
						<button
							onClick={() => openSignIn({})}
							className="px-5 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 text-sm sm:text-base"
						>
							Get Started
						</button>
					)}
				</div>
			</div>
			<Footer />
		</>
	);
};

export default About;

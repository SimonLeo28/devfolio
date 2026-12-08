import { motion } from "framer-motion";
import { useEffect } from "react";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Contact from "../components/sections/Contact";
import computerVisionImg from "../assets/images/books/Computer Vision-Bridging Theory and Application with Python Programming.jpg";
import pythonFundamentalsImg from "../assets/images/books/Python Programming Fundamentals-A Practical Guide.jpg";
import Navbar from "../components/layout/Navbar";

const books = [
  {
    title: "Computer Vision: Bridging Theory and Application with Python Programming",
    publisher: "Walnut Publication",
    image: computerVisionImg,
    link: "https://www.walnutpublication.com/author/771537038/?srsltid=AfmBOookOu0S5jrexP01M5KFQ8SoC80ueafTnH9WJZ5_idFR-lK__xy3",
  },
  {
    title: "Python Programming Fundamentals: A Practical Guide",
    publisher: "IIP (Iterative International Publishers)",
    image: pythonFundamentalsImg,
    link: "https://store.iipbooks.com/book/python-programming-fundamentals-a-practical-guide/",
  },
];

const BooksPublications = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 bg-gray-100 dark:bg-gray-900">
        <section className="w-full py-12 pt-24 sm:pt-20 px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-purple-600 dark:text-purple-400 hover:underline"
              >
                <FaArrowLeft />
                Back to Home
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Books and Publications
              </h1>
              <div className="w-20 h-1 bg-purple-600 mx-auto mt-4 rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {books.map((book, index) => (
                <motion.div
                  key={book.link}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{
                    y: -5,
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                  }}
                  className="h-full p-6 sm:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 flex flex-col items-center text-center"
                >
                  <div className="mb-5 w-44 h-60 sm:w-48 sm:h-64 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700 shadow-sm flex items-center justify-center">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                    {book.title}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-6">
                    {book.publisher}
                  </p>

                  <div className="mt-auto pt-2">
                    <a
                      href={book.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base font-medium rounded-lg shadow transition-colors duration-200"
                    >
                      Open Book
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Contact />
    </div>
  );
};

export default BooksPublications;

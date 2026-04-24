import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const MyBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMyBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5005/books/myBooks", {
        withCredentials: true,
      });
      setBooks(res.data.books || []);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch books", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBooks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await axios.delete(`http://localhost:5005/books/deleteBook/${id}`, {
        withCredentials: true,
      });
      setBooks(books.filter((b) => b._id !== id));
    } catch (error) {
      alert("Failed to delete book: " + (error.response?.data?.message || error.message));
    }
  };

  if (loading) return <div className="text-center py-10">Loading your books...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-primary">My Books</h1>
        <Link to="/add-book" className="btn btn-primary btn-sm">Add New Book</Link>
      </div>

      {books.length === 0 ? (
        <p>You haven't listed any books yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <div key={book._id} className="card bg-base-100 border border-base-300 shadow-xl overflow-hidden">
              <figure className="h-48 bg-base-200">
                {book.photos && book.photos.length > 0 ? (
                  <img src={book.photos[0]} alt={book.title} className="object-cover w-full h-full" />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-base-content/50">No Image</div>
                )}
              </figure>
              <div className="card-body p-4">
                <h2 className="card-title text-lg">{book.title}</h2>
                <p className="text-sm text-base-content/70">{book.author}</p>
                <div className="mt-2 text-xs font-semibold">
                  Type: <span className="text-primary">{book.listingType}</span>
                </div>
                <div className="card-actions justify-end mt-4 gap-2">
                  <button 
                    onClick={() => navigate(`/edit-book/${book._id}`, { state: { book } })} 
                    className="btn btn-secondary btn-outline btn-sm"
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDelete(book._id)} className="btn btn-error btn-outline btn-sm">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBooks;

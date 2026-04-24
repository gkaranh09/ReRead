import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationError, setLocationError] = useState("");

  const fetchBooks = async (lat, lng) => {
    try {
      const payload = {};
      if (lat && lng) {
        payload.lat = lat;
        payload.lng = lng;
      }
      
      const res = await axios.get("http://localhost:5005/books/getBooks", { 
        params: payload,
        withCredentials: true
      });
      
      setBooks(res.data.books || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchBooks(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
          console.log("No location provided by user on Home page");
          setLocationError("Showing all books. Enable location to see books within 100km.");
          fetchBooks();
        }
      );
    } else {
      fetchBooks();
    }
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading books in your area...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Nearby Exchanges</h1>
      {locationError && <p className="text-warning mb-4 text-sm">{locationError}</p>}
      
      {books.length === 0 ? (
        <p>No books available to exchange right now.</p>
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
                <div className="mt-2 text-xs font-semibold text-secondary">{book.area || "Area Unknown"}</div>
                <div className="card-actions justify-end mt-4">
                  <button className="btn btn-primary btn-sm rounded-full">Exchange</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

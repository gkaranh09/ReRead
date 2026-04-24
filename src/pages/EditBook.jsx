import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const EditBook = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    condition: "Good",
    listingType: "Sell",
    price: "",
    tags: "",
  });
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();

  useEffect(() => {
    if (state?.book) {
      const b = state.book;
      setFormData({
        title: b.title || "",
        author: b.author || "",
        condition: b.condition || "Good",
        listingType: b.listingType || "Sell",
        price: b.price || "",
        tags: b.tags ? b.tags.join(",") : "",
      });
    }
  }, [state]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    if (e.target.files.length > 5) {
      alert("Maximum 5 photos allowed.");
      return;
    }
    setPhotos(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = new FormData();
    payload.append("title", formData.title);
    payload.append("author", formData.author);
    payload.append("condition", formData.condition);
    payload.append("listingType", formData.listingType);
    if (formData.price) payload.append("price", formData.price);
    if (formData.tags) payload.append("tags", formData.tags);
    
    // Only upload photos if new ones selected
    if (photos.length > 0) {
      for (let i = 0; i < photos.length; i++) {
        payload.append("photos", photos[i]);
      }
    }

    try {
      const res = await axios.put(`http://localhost:5005/books/updateBook/${id}`, payload, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" }
      });
      if (res.data.success) {
        navigate("/my-books");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-base-100 border border-base-300 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Edit Listed Book</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="label">Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="input input-bordered w-full" required />
        </div>
        <div>
          <label className="label">Author</label>
          <input type="text" name="author" value={formData.author} onChange={handleInputChange} className="input input-bordered w-full" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Condition</label>
            <select name="condition" value={formData.condition} onChange={handleInputChange} className="select select-bordered w-full">
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
            </select>
          </div>
          <div>
            <label className="label">Listing Type</label>
            <select name="listingType" value={formData.listingType} onChange={handleInputChange} className="select select-bordered w-full">
              <option value="Sell">Sell</option>
              <option value="Exchange">Exchange</option>
              <option value="Both">Both</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label">Price (if selling)</label>
          <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label">Tags (comma separated)</label>
          <input type="text" name="tags" placeholder="e.g. fiction, maths, comic" value={formData.tags} onChange={handleInputChange} className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label">Photos (Select to replace existing)</label>
          <input type="file" name="photos" multiple accept="image/*" onChange={handlePhotoChange} className="file-input file-input-bordered file-input-primary w-full" />
        </div>
        
        <button type="submit" disabled={loading} className="btn btn-primary mt-4">
          {loading ? "Updating..." : "Update Book"}
        </button>
      </form>
    </div>
  );
};

export default EditBook;

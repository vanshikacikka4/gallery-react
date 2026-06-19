// import { useState, useRef, useEffect } from "react";
// import PhotoCard from "./PhotoCard";
// import { fetchPhotos } from "./PhotoService";
// import { useContext } from "react";
// import { ThemeContext } from "./ThemeContext";
// import Navbar from "./components/Navbar.jsx";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home.jsx";
// import About from "./pages/About.jsx";
// import Gallery from "./pages/Gallery.jsx";
// import Login from "./pages/Login.jsx";


// const showCategories = (...categories) => {
//   console.log(categories);
// };
// function App() {
  
//   const [photos, setPhotos] = useState([]);
//   const { theme, toggleTheme } = useContext(ThemeContext);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [loading, setLoading] = useState(true);
//   const [comment, setComment] = useState("");
//   const [comments, setComments] = useState([]);

//   const inputRef = useRef();

//   useEffect(() => { 
//   const loadPhotos = async () => {
//     const data = await fetchPhotos();
//     setPhotos(data);
//     setLoading(false);
//      showCategories(
//       "Mountain",
//       "Forest",
//       "Wildlife",
//       "Lake"
//     );
//   };


//   loadPhotos();
// }, []);
// const addComment = () => {
//   if (comment.trim() !== "") {
//     setComments([...comments, comment]);
//     setComment("");
//   }
// };

//  const filteredPhotos = photos.filter((photo) =>  {
//     const matchesSearch = photo.title
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesCategory =
//       category === "All" || photo.category === category;

//     return matchesSearch && matchesCategory;
//   });

//   const totalPhotos = photos.reduce(
//     (count) => count + 1,
//     0
//   );


//   if (loading) {
//     return <h2>Loading Photos...</h2>;
//   }

//   return (
//     <div className={theme}>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/gallery" element={<Gallery />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>

//       <h1>🌿 Nature Photography Gallery</h1>
//     <p>
//       Explore beautiful landscapes, forests,
//       lakes and wildlife photography.
//     </p>

//       <h2>Total Photos: {totalPhotos}</h2>

//       <input
//         ref={inputRef}
//         type="text"
//         placeholder="Search photos..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <button
//         onClick={() =>
//           inputRef.current.focus()
//         }
//       >
//         Focus Search
//       </button>

//       <button
//   onClick={() =>
//     setPhotos([
//       ...photos,
//       {
//         id: Date.now(),
//         title: "New Waterfall",
//         category: "Lake",
//         image:
//           "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
//         description:
//           "Added using Spread Operator"
//       }
//     ])
//   }
// >
//   Add Photo
// </button>

//       <div className="buttons">
//         <button onClick={() => setCategory("All")}>
//           All
//         </button>

//         <button
//           onClick={() =>
//             setCategory("Mountain")
//           }
//         >
//           Mountain
//         </button>

//         <button
//           onClick={() =>
//             setCategory("Forest")
//           }
//         >
//           Forest
//         </button>

//         <button
//           onClick={() =>
//             setCategory("Wildlife")
//           }
//         >
//           Wildlife
//         </button>

//         <button
//           onClick={() =>
//             setCategory("Lake")
//           }
//         >
//           Lake
//         </button>
//       </div>

//       <div className="gallery">
//   {filteredPhotos.map((photo) => (
//     <PhotoCard
//       key={photo.id}
//       photo={photo}
//     />
//   ))}
// </div>
// <div className="comment-box">
//   <h2>Comments</h2>

//   <textarea
//     placeholder="Write your comment..."
//     value={comment}
//     onChange={(e) =>
//       setComment(e.target.value)
//     }
//   />

//   <br />

//   <button onClick={addComment}>
//     Add Comment
//   </button>

//   {comments.map((c, index) => (
//     <p key={index}>
//       💬 {c}
//     </p>
//   ))}
// </div>
//     </div>
//   );
// }

// export default App;
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Gallery from "./pages/Gallery.jsx";
import Login from "./pages/Login.jsx";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
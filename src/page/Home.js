

import { useState, useEffect } from 'react'; 
import Products from '../component/Products';
import Spinner from '../component/Spinner';
function Home() {

  const API_URL = "https://fakestoreapi.com/products";
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  async function fetchPosts() {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setPosts(data);

    } catch (error) {
      console.error("Error fetching posts:", error);
     } 
    setLoading(false);
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="flex flex-wrap justify-center ">
      {loading ? (
        <Spinner />
      ) : posts.length > 0 ? (
        posts.map((post) => (
          <Products post={post} key={post.id} />
        ))
      ) : (
        <p>No products found.</p>
      )}  
    </div>
  );
}
 
export default Home;
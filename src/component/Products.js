

import { useState } from 'react';

const Products = ({ post }) => {
     const [expanded, setExpanded] = useState(false);
  
    return (
        <div className="border-2 border-gray-300 rounded-md p-4 m-4 w-80 flex  h-auto flex-col items-center gap-4 ">
            <div>
                <div>
                    <h2 className="text-lg font-bold h-auto">{post.title}</h2>
                </div>

                <div className="h-auto">
                   <p>
                        {expanded ? post.description : `${post.description.slice(0, 100)}...`}

                        {post.description.length > 100 && (
                            <button 
                            onClick={() => setExpanded(!expanded)}
                            className="text-blue-500 ml-2 h-auto underline"
                            >
                            {expanded ? "Show less" : "Read more"}
                            </button>
                        )}
                    </p>
                </div>

                <div className="mt-2 h-auto">
                    <p className="text-xl font-bold text-green-500 h-auto">${post.price.toFixed(2)}</p>
                </div>
                <div className="mt-4 h-auto">
                    <p>
                        <img src={post.image} alt={post.title} className=" w-full h-auto" />
                    </p>
                </div>
            </div>
            <div>
                <button className="bg-blue-500 h-auto text-white px-12 py-3 rounded-md hover:bg-blue-600">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default Products;
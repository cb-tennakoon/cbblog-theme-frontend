// "use client";

// import { useEffect, useState } from 'react';

// // Define the type for a WordPress post based on the WP REST API response
// interface Post {
//   id: number;
//   title: {
//     rendered: string;
//   };
// }

// export default function Home() {
//   const [posts, setPosts] = useState<Post[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_WP_API_URL}/wp-json/wp/v2/posts`
//         );
//         if (!response.ok) {
//           throw new Error('Failed to fetch posts');
//         }
//         const data: Post[] = await response.json();
//         setPosts(data);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : 'An error occurred');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPosts();
//   }, []);

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>Error: {error}</div>;

//   return (
//     <div>
//       <h1>Posts from WordPress</h1>
//       <ul>
//         {posts.map((post) => (
          
//           // <li key={post.id} dangerouslySetInnerHTML={{ __html: post.title.rendered ,__html: post.id.rendered , }} />
//           <li key={post.id || Math.random()}>
//           <span className="post-title">{post.title.rendered}</span>
//           <span className="post-id"> ID: {post.id}</span>
//         </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

export default function Home() {
  return (
  <div>
    <h1>Home</h1>
  </div>
  )
}
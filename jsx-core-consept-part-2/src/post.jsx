import { use } from "react";
import Post from './posts';

export default function Posts ({postPromise}){
    const post = use(postPromise)
    console.log(post);
    return(
        <div className="card">
            <h2>All post are here : {post.length}</h2>

            {
                post.map(post => <Post key={post.id} post={post}></Post>)
            }
        </div>
    )
}
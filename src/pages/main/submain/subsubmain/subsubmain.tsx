import type { PostProps } from "../../main"
export default function Subsubmain({posts}: {posts: PostProps[]}) {
    return (
        <div>
            <h1>Subsubmain</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )
}
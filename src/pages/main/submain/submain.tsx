import type { PostProps } from "../main"
import Subsubmain from "./subsubmain/subsubmain"

export default function Submain({ posts }: { posts: PostProps[] }) {
    return (
        <div>
            <h1>Submain</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </div>
            ))}
            <Subsubmain posts={posts} />
        </div>
    )
}
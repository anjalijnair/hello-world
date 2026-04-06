import { createBrowserRouter } from "react-router-dom";
import About from "./About";
import App from "../App";
import Crud from "./Crud";
import ListPosts from "./blog/ListPost";
import PostListItem from "./blog/PostListItem"; 
import CreatePost from "./blog/CreatePost";
import ViewPost from "./blog/ViewPost";
import EditPost from "./blog/EditPost";
import Register from "./auth/register";
import Login from "./auth/Login";

const router = createBrowserRouter([
    { path: '', element: <App/> },
    { path: 'aboutus', element: <About/> },
    { path: 'crud', element: <Crud/> },
    { path: 'blog/posts', element: <ListPosts/> },
    { path: 'blog/posts/create', element: <CreatePost/> },
    { path: 'blog/posts/:postId', element: <ViewPost/> },
    { path: 'blog/posts/:postId/edit', element: <EditPost/> },
    { path: 'blog/posts/:postId/delete', element: <PostListItem/> },
    { path: 'register', element: <Register /> },
    { path: 'login', element: <Login/> },
    
]);

export default router;
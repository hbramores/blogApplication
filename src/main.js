import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import "notyf/notyf.min.css";
import "./style.css";

import { createApp } from 'vue';
import { createPinia } from "pinia";
import App from './App.vue';


import RegisterPage from "./pages/Register.vue";
import LoginPage from "./pages/Login.vue";
import LogoutPage from "./pages/Logout.vue";
import ErrorPage from "./pages/Error.vue";
import AddPostPage from "./pages/AddPost.vue";
import PostPage from "./pages/Posts.vue";
import MyPostsPage from "./pages/MyPosts.vue";
import PostDetails from "./pages/PostDetails.vue";


import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [

        // DEFAULT ROUTE
        {
            path: "/",
            redirect: "/login"
        },
        {
            path: "/posts",
            name: "Posts",
            component: PostPage,
        },
        {
            path: "/addPost",
            name: "AddPost",
            component: AddPostPage,
        },
        {
            path: "/myPosts",
            name: "MyPosts",
            component: MyPostsPage,
        },
        {
            path: "/updatePost/:id",
            name: "EditPost",
            component: AddPostPage,
        },
        {
            path: "/posts/:id",
            name: "PostDetails",
            component: PostDetails,
        },

        {
            path: "/register",
            name: "Register",
            component: RegisterPage,
        },
        {
            path: "/login",
            name: "Login",
            component: LoginPage,
        },
        {
            path: "/logout",
            name: "Logout",
            component: LogoutPage,
        },
        {
            path: "/:catchAll(.*)",
            component: ErrorPage,
        }
    ]
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount("#app");

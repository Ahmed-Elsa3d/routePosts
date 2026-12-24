import { createHashRouter, RouterProvider } from "react-router";
import "./App.css";
import Layout from "./components/Layout/Layout";
import Signup from "./pages/Signup/Signup";
import NotFound from "./components/NotFound/NotFound";
import Profile from "./pages/Profile/Profile";
import Posts from "./pages/Posts/Posts";
import Login from "./pages/Login/Login";
import PostDetails from "./pages/Posts/PostDetails";
import Bookmarks from "./pages/Bookmarks";
import Notifications from "./pages/Notifications";
import { Toaster } from "react-hot-toast";
import { AuthContextProvider } from "./Context/AuthContext";
import ProtectedRouting from "./components/ProtectedRoute/ProtectedRouting";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { NotificationCountProvider } from "./Context/NotificationCountContext";

function App() {
  const Router = createHashRouter([
    {
      path: "",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        {
          index: true,
          element: (
            <ProtectedRouting>
              <Profile />
            </ProtectedRouting>
          ),
        },
        {
          path: "profile",
          element: (
            <ProtectedRouting>
              <Profile />
            </ProtectedRouting>
          ),
        },
        {
          path: "posts",
          element: (
            <ProtectedRouting>
              <Posts />
            </ProtectedRouting>
          ),
        },
        {
          path: "posts/:id",
          element: (
            <ProtectedRouting>
              <PostDetails />
            </ProtectedRouting>
          ),
        },
        {
          path: "bookmarks",
          element: (
            <ProtectedRouting>
              <Bookmarks />
            </ProtectedRouting>
          ),
        },
        {
          path: "notifications",
          element: (
            <ProtectedRouting>
              <Notifications />{" "}
            </ProtectedRouting>
          ),
        },
      ],
    },
    {
      path: "login",
      element: <Login />,
    },
    {
      path: "signup",
      element: <Signup />,
    },
  ]);
  const queryclient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryclient}>
        <AuthContextProvider>
          <NotificationCountProvider>
            <Toaster />
            <RouterProvider router={Router} />
            <ReactQueryDevtools initialIsOpen={false} />
          </NotificationCountProvider>
        </AuthContextProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;

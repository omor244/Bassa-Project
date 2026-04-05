
import MainLayOut from "@/LayOut/MainLayOut";
import HomePage from "@/Pages/HomePage";
import NewsPage from "@/Pages/NewsPage";

import { createBrowserRouter } from "react-router";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayOut/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: "/news",
                element: <NewsPage/>
            }
        ]
    },
]);
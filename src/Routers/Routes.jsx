 import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Book from "../pages/Books/Book";


 export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
        {
            path:"/",
            Component:Book
        }
    ]
  },
]);
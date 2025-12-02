import { createBrowserRouter } from "react-router";
import RootLayout from '../layout/rootlayout';
import Home from "../pages/home/Home";
import Register from "../pages/Register/Register";
import Login from "../pages/Login/Login";

import FindTutor from "../pages202/FindTutor/findTutor";

import MyTutorials from "../pages202/MyTutorials/MyTutorials";
import MyBookedTutors from "../pages202/MyBookedTutors/MyBookedTutors";
import TutorDetails from "../pages202/TutorDetails/TutorDetails";
import PrivateRoute from "../pages202/PrivateRoute/PrivateRoute";
import AddTutorials from "../pages202/addTutorials/AddTutorials";
import Error404 from "../Error404.jsx";
 












const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
   children: [
  {
    index: true,
    element: <Home />,
  },
  {
    path: "home",
    element: <Home />,
  },
  {
    path: "register",
    element: <Register/>,
  },
  {
    path :'login',
    element :<Login/>
  },
  
{
  path:'/find-tutors',
  element:<FindTutor></FindTutor>
},


// {
//   path:'/my-booked-tutors',
//   element:<MyBookedTutors></MyBookedTutors>
// },
{
  path:'/find-tutors',
  element:<FindTutor></FindTutor>
},
{
  path:'/find-tutors/:category', // dynamic route for language category
  element:<FindTutor></FindTutor>
},
{
  path: "/tutor/:id",
  element: <TutorDetails />,
  loader: ({ params }) =>
    fetch(`https://server-pi-tan.vercel.app/tutors/details/${params.id}`)
},
{
  path: '/my-booked-tutors',
  element: (
    <PrivateRoute>
      <MyBookedTutors />
    </PrivateRoute>
  )
},
{
  path: '/add-tutorials',
  element: (
    <PrivateRoute>
      <AddTutorials />
    </PrivateRoute>
  )
},
{
  path: '/my-tutorials',
  element: (
    <PrivateRoute>
      <MyTutorials />
    </PrivateRoute>
  )
},
{ path: "*", element: <Error404 /> }





]

  },
]);

export default router;

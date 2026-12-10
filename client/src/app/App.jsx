

// // import AppRoutes from "./AppRoutes";
// // import Navbar from "../components/layout/Navbar"

// // function App() {
  

// //   return (
// //    <>
// //    <Navbar/>
// //    <AppRoutes />

// //    </>
// //   )
// // }

// // export default App


// import AppRoutes from "./AppRoutes";
// import Navbar from "../components/layout/Navbar";
// import Sidebar from "../components/layout/Sidebar";

// function App() {
//   return (
//     <>
//       <Navbar />

//       <div className="app-layout">
//         <Sidebar />

//         <main className="main-content">
//           <AppRoutes />
//         </main>
//       </div>
//     </>
//   );
// }

// export default App;

import AppRoutes from "./AppRoutes";
import Navbar from "../components/layout/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <AppRoutes />
      </main>
    </>
  );
}

export default App;

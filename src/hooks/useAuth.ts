// import { useEffect, useState } from "react";
// import api from "../api/api";

// export function useAuth() {
//   const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
//   const [user, setUser] = useState<{ username: string } | null>(null);

//   useEffect(() => {
//     api
//       .get("users/userinfo")
//       .then((res) => {
//         setIsAuthenticated(true);
//         setUser(res.data);
//       })
//       .catch(() => {
//         setIsAuthenticated(false);
//         setUser(null);
//       });
//   }, []);

//   return { isAuthenticated, user };
// }

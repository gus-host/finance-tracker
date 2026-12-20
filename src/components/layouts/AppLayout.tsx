import { Outlet } from "react-router-dom";
import Header from "../Header";
import Navigation from "../Navigation";
import { useEffect } from "react";
import user, { newMonthCategoryData } from "../../data/user.data";
import { months } from "../../data/months.data";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/features/appSlice";
function AppLayout() {
  const dispatch = useDispatch();
  useEffect(() => {
    const storedUser = localStorage.getItem("userData");

    if (storedUser) {
      dispatch(setUser(JSON.parse(storedUser)));
      return;
    }

    const userData = user;
    const date = new Date();
    const year = `${date.getFullYear()}`;
    const month = months[date.getMonth()];

    let newUserData = userData;

    if (!userData?.[year]?.[month]) {
      newUserData = {
        ...userData,
        [year]: {
          ...userData[year],
          [month]: { categories: newMonthCategoryData },
        },
      };
    }

    localStorage.setItem("userData", JSON.stringify(newUserData));
    dispatch(setUser(newUserData));
  }, [dispatch]);

  return (
    <div className="font-roboto font-bold max-w-315 mx-auto px-7.5 pt-36.25 dvh">
      <Header />
      <div>
        <Navigation />
        <div className="min-[900px]:pl-75 pb-50 max-[900px]:pb-28">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;

import React from "react";
import { CiSearch } from "react-icons/ci";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import logo from "../assets/Image/logo.png";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { IoEarthOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AuthUtils } from "../utils/Auth.utils";
import { UserLogout } from "../redux/Auth/Auth.reducer";
import axios from "axios";
function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const Logout = async () => {
    try {
      const res = await AuthUtils.logout();
      if (res?.data?.message) {
        dispatch(UserLogout());
        navigate("/signin");
      }
    } catch (error) {
      console.log(error);
    }
  };
  // useEffect(() => {
  //   const checkUser = async () => {
  //     try {
  //       const res = await axios.get(
  //         "http://localhost:8080/api/user/checkuserAuth",
  //         {
  //           withCredentials: true,
  //         }
  //       );
  //     } catch (error) {
  //       console.log(error.response?.data?.message);
  //       const status = error.response?.status;
  //       const message = error.response?.data?.message;
  //       console.log("Auth check failed:", message);

  //       if (status === 401 || status === 400) {
  //         dispatch(UserLogout());
  //         navigate("/signin");
  //       }
  //     }
  //   };

  //   checkUser();
  // }, [dispatch, navigate]);

  return (
    <div>
      <div className="Navbar w-[100%] h-[72px] bg-white shadow-lg ">
        <div className="Navbar-Contain w-[97%] h-[100%] m-auto flex items-center gap-[20px]">
          <div className="Navbar-logo w-[100px] h-[50%] ">
            <Link to="/">
              <img src={logo} alt={logo} className="w-[100%] h-[34px] " />
            </Link>
            {/* <h1 className="mt-1 text-2xl">Mentora</h1> */}
          </div>
          <div className="Navbar-Explore">
            <h1>Explore</h1>
          </div>
          <div className="Navbar-input w-[640px] h-[70%] relative">
            <input
              type="text"
              placeholder="Find expert-led courses to boost your career"
              className="w-full h-full rounded-[50px] px-[30px] placeholder-[#666] border border-[#666] outline-none focus:border-[#6d28d2]"
            />
            <CiSearch className="size-[20px] absolute top-[17px] left-[5px] text-[#666]" />
          </div>
          <div className="w-[850px]  h-[50%]  flex justify-between">
            <div className="flex gap-[10px]">
              <div className="Navbar-menu Plans p-[9px] rounded-[5px]  hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer">
                <h1 className="text-[14px] text-[#303141] ">Plans & Pricing</h1>
              </div>
              <HoverCard>
                <HoverCardTrigger asChild>
                  <div className="Navbar-menu Plans p-[9px] rounded-[5px] hover:bg-gray-500 hover:text-[#6d28d2]  transition cursor-pointer">
                    <h1 className="text-[14px] text-[#303141"> Business</h1>
                  </div>
                </HoverCardTrigger>
                <HoverCardContent className="w-80">
                  <div className="flex justify-between space-x-4">
                    <div className="space-y-1">
                      <p className="text-sm text-center text-[18px] text-[black] font-[bold]">
                        Get your team access to over 30,000 top courses,
                        anytime, anywhere.
                      </p>
                      <div className="flex items-center pt-2">
                        <button className="w-[100%]  p-2 font-[bold] text-white bg-[#6d28d2] rounded-[5px]">
                          Try Business
                        </button>
                      </div>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger asChild>
                  <div className="Navbar-menu Plans p-[9px] rounded-[5px] hover:bg-[rgba(109,40,210,0.12)] hover:text-[#6d28d2]  transition cursor-pointer">
                    <h1 className="text-[14px] text-[#303141">Business</h1>
                  </div>
                </HoverCardTrigger>
                <HoverCardContent className="w-80">
                  <div className="flex justify-between space-x-4">
                    <div className="space-y-1">
                      <p className="text-sm text-center text-[18px] text-[black] font-[bold]">
                        Turn what you know into an opportunity and reach
                        millions around the world.
                      </p>
                      <div className="flex items-center pt-2">
                        <button className="w-[100%]  p-2 font-[bold] text-white bg-[#6d28d2] rounded-[5px]">
                          Learn more
                        </button>
                      </div>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </div>
            <div className="flex gap-[15px]">
              <div className=" rounded-[5px] p-[5px] hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer">
                <AiOutlineShoppingCart className="size-[25px] m-auto   " />
              </div>
              {user?.role === true ? (
                <Link to={"/addcourse"}>
                  <button className="px-[18px] mr-[10px] py-[7px]  text-[14px] border-[1px] border-[#6d28d2] rounded-[5px] text-[#6d28d2] font-bold hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer">
                    Add Course
                  </button>
                </Link>
              ) : null}
              {user ? (
                <div className="LogingOut">
                  <Link to={"/Profile"}>
                    <button className="px-[18px] mr-[10px] py-[7px]  text-[14px] border-[1px] border-[#6d28d2] rounded-[5px] text-[#6d28d2] font-bold hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer">
                      Profile
                    </button>
                  </Link>
                  <button
                    onClick={(e) => Logout(e)}
                    className="px-[18px] py-[7px]  text-[14px] border-[1px] border-[#6d28d2] rounded-[5px] text-[#6d28d2] font-bold hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer"
                  >
                    LogOut
                  </button>
                </div>
              ) : (
                <>
                  <div className="Loging">
                    <Link to={"/Signin"}>
                      <button className="px-[18px] py-[7px]  text-[14px] border-[1px] border-[#6d28d2] rounded-[5px] text-[#6d28d2] font-bold hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer">
                        Login
                      </button>
                    </Link>
                  </div>
                  <div className="Signup">
                    <Link to={"/Signup"}>
                      <button className="px-[18px] py-[7px]  text-[14px] border-[1px] border-[#6d28d2] bg-[#6d28d2] text-white rounded-[5px] text-[#6d28d2] font-bold  cursor-pointer">
                        Singup
                      </button>
                    </Link>
                  </div>
                </>
              )}

              <div className=" rounded-[5px] p-[5px] hover:bg-[rgba(109,40,210,0.12)]  border-[1px] border-[#6d28d2] transition cursor-pointer">
                <IoEarthOutline className="size-[25px] m-auto " />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

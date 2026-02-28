import React from "react";
import auth from "../assets/Image/desktop-illustration-step-2-x2.webp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MdOutlineMail } from "react-icons/md";
import { FaGoogle } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { AuthUtils } from "../utils/Auth.utils";
function Signup() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: "",
    name: "",
    password: "",
  });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await AuthUtils.SignUp(data);
    console.log(data);
    if (res?.data?.message) {
      console.log(res);
      navigate("/verify");
    }
  };
  return (
    <div>
      <div className="Singup w-[100%] h-[800px] ">
        <div className="Singup-Contain w-[75%] h-[100%]  m-auto pt-[64px] pb-[64px] flex justify-between">
          <div className="Singup-left w-[47%] h-[100%]">
            <img src={auth} alt={auth} srcSet="" className="w-[100%]" />
          </div>
          <div className="Singup-Right w-[47%] h-full p-[48px] flex items-center justify-center">
            <Card className="w-full max-w-md border-none shadow-none">
              <CardContent>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="text-center">
                    <h1 className="text-[30px] font-bold text-[#2a2b3f]">
                      Sign up with email
                    </h1>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full name</Label>
                    <Input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Full name"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="password"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="flex items-center space-x-2 ">
                    <input type="checkbox" id="offers" className="w-4 h-4" />
                    <Label htmlFor="offers" className="text-sm text-[#2A2B3F]">
                      Send me special offers, personalized recommendations, and
                      learning tips.
                    </Label>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#9147ff] hover:bg-[#7f3deb] text-white p-[25px] rounded-[5px]"
                  >
                    <span className="mr-1 text-[16px]">
                      <MdOutlineMail className="size-[16px]" />
                    </span>{" "}
                    Continue with email
                  </Button>
                  <div className="relative text-center text-sm text-muted-foreground">
                    <span className="bg-background px-2 z-10 relative">
                      Other sign up options
                    </span>
                    <div className="absolute top-1/2 w-full border-t border-gray-300 z-0 left-0" />
                  </div>
                  <div className="w-[50%] m-auto grid grid-cols-3 gap-4 pb-[15px]">
                    <Button
                      variant="outline"
                      className="w-full border-[#6d28d2] p-[15px]  hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer"
                    >
                      <FaGoogle className="size-[25px]" />
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-[#6d28d2] p-[15px]  hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer"
                    >
                      <FaFacebook className="size-[25px] text-[#1877f2]" />
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-[#6d28d2] p-[15px]  hover:bg-[rgba(109,40,210,0.12)]  transition cursor-pointer"
                    >
                      <FaApple className="size-[25px] " />
                    </Button>
                  </div>
                  <p className="text-xs text-center text-muted-foreground text-[#2A2B3F] text-[12px]">
                    By signing up, you agree to our{" "}
                    <a href="#" className="underline text-[#af72fd]">
                      Terms of Use
                    </a>{" "}
                    and{" "}
                    <a href="#" className="underline text-[#af72fd]">
                      Privacy Policy
                    </a>
                    .
                  </p>
                  <p className="text-center text-sm py-[16px] bg-[#F6F7F9] text-[#2A2B3F] text-[16px] ">
                    Already have an account?{" "}
                    <Link
                      to={"/Signin"}
                      className="text-[#9147ff] font-semibold underline"
                    >
                      Log in
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;

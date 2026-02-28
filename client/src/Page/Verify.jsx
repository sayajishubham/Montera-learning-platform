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

export default function Verify() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    otp: "",
  });

  const Submit = async (e) => {
    e.preventDefault();
    console.log(data);

    const res = await AuthUtils.verify(data);

    if (res?.data?.message) {
      console.log(res);
      navigate("/signin");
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
                <form className="space-y-6" onSubmit={(e) => Submit(e)}>
                  <div className="text-center">
                    <h1 className="text-[30px] font-bold text-[#2a2b3f]">
                      Verify to continue your learning journey
                    </h1>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">OTP</Label>
                    <Input
                      id="email"
                      type="text"
                      placeholder="Enter Otp"
                      value={data.otp}
                      onChange={(e) =>
                        setData({ ...data, otp: e.target.value })
                      }
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#9147ff] hover:bg-[#7f3deb] text-white p-[25px] rounded-[5px]"
                  >
                    <span className="mr-1 text-[16px]">
                      <MdOutlineMail className="size-[16px]" />
                    </span>{" "}
                    Verify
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
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

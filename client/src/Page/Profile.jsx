import React from "react";
import { image, Joined } from "../utils//Ui.utils";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  Camera,
  Mail,
  MapPin,
  Briefcase,
  Calendar,
  Edit,
  X,
  Check,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import axios from "axios";
import { SetUser } from "../redux/Auth/Auth.reducer";
import Hobbies from "../Component/Hobbie";

export default function Profile() {
  const { user } = useSelector((store) => store.auth);
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useDispatch();

  // When joined
  const join = Joined(user?.createdAt);
  const [FormData, setEditData] = useState({ name: "", profileImage: null });

  const handleInputChange = (e) => {
    if (e.target.name == "profileImage") {
      setEditData({ ...FormData, [e.target.name]: e.target.files[0] });
    } else {
      setEditData({ ...FormData, [e.target.name]: e.target.value });
    }
  };

  const handleSave = async () => {
    if (FormData.name !== "" || FormData.profileImage !== "") {
      if (FormData.name === "") {
        FormData.name = user?.name;
      }
      try {
        const res = await axios.patch(
          `http://localhost:8080/api/user/updateuserinfo/${user?._id}`,
          { ...FormData },
          {
            withCredentials: true,
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        toast.success(res?.data?.message);
        dispatch(SetUser(res?.data?.user));
      } catch (error) {
        toast.error(error.res?.data?.message || error.message);
      }
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="w-full h-full ">
      <div className="w-2xl m-auto mt-7">
        <Card className="w-full max-w-3xl shadow-xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-sky-400 to-sky-600"></div>
          <div className="px-6 sm:px-8 relative">
            <div className="flex flex-col sm:flex-row gap-6 -mt-16 sm:-mt-20">
              <div className="relative group">
                <Avatar className="h-32 w-32 sm:h-40 sm:w-40 border-4 border-white shadow-md">
                  <AvatarImage src={image(user)} alt="user iamge" />
                  <AvatarFallback className="bg-sky-100 text-sky-600 text-4xl">
                    <User />
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <label
                    htmlFor="profile-image"
                    className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Camera className="h-8 w-8 text-white" />1
                    <input
                      id="profile-image"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      name="profileImage"
                      onChange={handleInputChange}
                    />
                  </label>
                )}
              </div>
              <div className="flex-1 pt-4 sm:pt-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    {isEditing ? (
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          name="name"
                          defaultValue={user?.name}
                          onChange={handleInputChange}
                          className="text-xl font-bold"
                        />
                      </div>
                    ) : (
                      <h1 className="text-2xl sm:text-3xl font-bold">
                        {user?.name}
                      </h1>
                    )}
                    <div className="flex items-center gap-1 text-gray-500 mt-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">Joined {join} Hours ago</span>
                    </div>
                  </div>
                  <div>
                    {isEditing ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleCancel}
                        >
                          <X className="h-4 w-4 mr-1" /> Cancel
                        </Button>
                        <Button size="sm" onClick={handleSave}>
                          <Check className="h-4 w-4 mr-1" /> Save
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit className="h-4 w-4 mr-1" /> Edit Profile
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <Tabs defaultValue="about" className="mt-6">
              <TabsList className="mb-4">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="space-y-6 pb-6">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Bio</h2>
                  {isEditing ? (
                    <Textarea
                      name="bio"
                      value="Passionate about turning thoughts into words and stories
                      into blogs"
                      className="min-h-[100px]"
                      readOnly
                    />
                  ) : (
                    <p className="text-gray-600">
                      Passionate about turning thoughts into words and stories
                      into blogs.
                    </p>
                  )}
                </div>

                <Separator />

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Contact Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Mail className="h-5 w-5 text-gray-500" />
                      {isEditing ? (
                        <Input name="email" value={user?.email} disabled />
                      ) : (
                        <span>{user?.email}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      {isEditing ? (
                        <Input name="city" value="Mumbai , India" disabled />
                      ) : (
                        <span>Mumbai , India</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-gray-500" />
                      {isEditing ? (
                        <Input
                          name="occupation"
                          value="Senior Frontend Developer"
                          disabled
                        />
                      ) : (
                        <span>Senior Frontend Developer</span>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                <Hobbies />
              </TabsContent>

              <TabsContent value="settings" className="space-y-4 pb-6">
                <div className="bg-gray-50 p-6 rounded-lg text-left">
                  <h3 className="text-lg font-medium text-gray-500 inline-flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6 mr-2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.559.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.398.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                    </svg>
                    Settings
                  </h3>
                  <Separator />
                  <p className="text-gray-400"></p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Card>
      </div>
    </div>
  );
}

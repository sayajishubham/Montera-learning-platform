export const image = (user) => {
    const isFullUrl = user?.profileImage?.startsWith("http");
    const profilepic = isFullUrl
        ? user.profileImage
        : user?.profileImage
            ? `http://localhost:8080/user/${user?.profileImage}`
            : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI9lRck6miglY0SZF_BZ_sK829yiNskgYRUg&s";

    return profilepic;
};
export const Joined = (created) => {
    const CreatedDate = new Date(created);
    const nowDate = new Date();
    const time = nowDate - CreatedDate;
    const diffInHours = Math.floor(time / (1000 * 60 * 60));
    return diffInHours
}


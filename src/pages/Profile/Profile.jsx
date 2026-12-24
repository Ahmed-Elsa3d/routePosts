import { FileText, UsersRound } from "lucide-react";
import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { useContext } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import UploadProfilePhoto from "../../components/UploadProfilePhoto";
import ChangePasswordBtn from "../../components/ChangePasswordBtn";

export default function Profile() {
  const { token } = useContext(AuthContext);
  function handleGetProfile() {
    return axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: { token: token },
    });
  }
  const { data, isLoading, isError, Error } = useQuery({
    queryKey: ["ownProfile"],
    queryFn: handleGetProfile,
  });
  const profileData = data?.data.data.user;
  return (
    <main id="main-content" className="page-wrap narrow-page">
      <h1>Your profile</h1>
      <section className="panel profile-card" aria-labelledby="profile-name">
        {profileData?.cover != "" ? (
          <img src={profileData?.cover} className="w-full object-fill" />
        ) : (
          <div className="profile-cover" aria-hidden="true" />
        )}

        <div className="profile-content">
          <div className="profile-top">
            <span className="avatar profile-avatar">
              {profileData?.photo ? (
                <img
                  className="w-full h-full object-cover rounded-full"
                  src={profileData?.photo}
                />
              ) : (
                profileData?.name.slice(0, 1)
              )}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <UploadProfilePhoto />

              <ChangePasswordBtn />
            </div>
          </div>
          <h2 id="profile-name">{profileData?.name}</h2>
          <p className="muted">@{profileData?.username}</p>
          <dl className="profile-stats">
            <div>
              <UsersRound size={18} aria-hidden="true" />
              <dd>{profileData?.followersCount}</dd>
              <dt>Followers</dt>
            </div>
            <div>
              <dd>{profileData?.followingCount}</dd>
              <dt>Following</dt>
            </div>
            <div>
              <dt>Email:</dt>
              <dd>{profileData?.email}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="panel empty-panel" aria-labelledby="profile-posts">
        <FileText size={28} aria-hidden="true" />
        <h2 id="profile-posts">Your posts</h2>
        <p>Posts you publish will appear here.</p>
        <Link className="text-link" to="/posts">
          Go to the feed
        </Link>
      </section>
    </main>
  );
}

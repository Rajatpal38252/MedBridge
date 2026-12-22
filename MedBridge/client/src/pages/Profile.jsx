import { useEffect, useState } from "react";
import { Camera, Edit3, HeartHandshake, Pill, TrendingUp, Save, X } from "lucide-react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { getCurrentUser } from "../utils/mockAuth";
import { useAuth } from "../hooks/useAuth";

function Profile() {
  const { saveProfile } = useAuth();
  const [profile, setProfile] = useState(getCurrentUser() || {
    name: "",
    email: "",
    phone: "",
    bio: "",
    avatar: null,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [avatar, setAvatar] = useState(getCurrentUser()?.avatar || null);

  useEffect(() => {
    const user = getCurrentUser();
    setProfile(user || {
      name: "",
      email: "",
      phone: "",
      bio: "",
      avatar: null,
    });
    setAvatar(user?.avatar || null);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result);
      setProfile((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    saveProfile({
      name: profile.name,
      phone: profile.phone,
      bio: profile.bio,
      avatar,
    });
    setIsEditing(false);
  };

  const stats = [
    { label: "Donations Made", value: "12", icon: Pill },
    { label: "Requests Helped", value: "8", icon: HeartHandshake },
    { label: "Impact Score", value: "94%", icon: TrendingUp },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your account details and activity.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(profile.name || "User") + "&background=2563eb&color=fff"}
                  alt="Profile"
                  className="h-20 w-20 rounded-full object-cover border-4 border-blue-100"
                />
                <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
                  <Camera size={16} />
                  <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                </label>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
                <p className="text-gray-600">{profile.bio || "Member of MedBridge"}</p>
                <p className="mt-1 text-sm text-gray-500">Verified community member</p>
              </div>
            </div>

            <button
              onClick={() => (isEditing ? setIsEditing(false) : setIsEditing(true))}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              {isEditing ? <X size={16} /> : <Edit3 size={16} />}
              {isEditing ? "Cancel" : "Edit Profile"}
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
              {isEditing ? (
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Save size={16} />
                  Save
                </button>
              ) : null}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-gray-700">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={profile.name || ""}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-gray-200 p-3"
                  />
                ) : (
                  <p className="mt-2 text-gray-700">{profile.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                <p className="mt-2 text-gray-700">{profile.email}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700">Phone Number</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="phone"
                    value={profile.phone || ""}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-gray-200 p-3"
                  />
                ) : (
                  <p className="mt-2 text-gray-700">{profile.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700">Bio</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="bio"
                    value={profile.bio || ""}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-gray-200 p-3"
                  />
                ) : (
                  <p className="mt-2 text-gray-700">{profile.bio || "Member of MedBridge"}</p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700">Short Bio</label>
              {isEditing ? (
                <textarea
                  name="bio"
                  value={profile.bio || ""}
                  onChange={handleChange}
                  className="mt-2 h-24 w-full rounded-xl border border-gray-200 p-3"
                />
              ) : (
                <p className="mt-2 text-gray-700">{profile.bio || "Member of MedBridge"}</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800">Donation Statistics</h3>
              <div className="mt-4 space-y-3">
                {stats.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-white p-2 text-blue-600">
                          <Icon size={16} />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      </div>
                      <span className="text-lg font-bold text-gray-800">{item.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800">Profile Notes</h3>
              <p className="mt-3 text-sm text-gray-600">
                Keep your profile updated so donors and patients can trust your requests and donations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;
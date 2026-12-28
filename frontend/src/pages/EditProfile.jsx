import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ImageInput from "../components/common/ImageInput";
import useAuth from "../hooks/useAuth";
import { updateProfile, changePassword } from "../api/auth.api";

export default function EditProfile() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(user.bio || "");
  const [avatar, setAvatar] = useState(null);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    const form = new FormData();
    form.append("username", username.trim());
    form.append("email", email.trim());
    form.append("bio", bio);
    if (avatar) form.append("avatar", avatar);
    try {
      const res = await updateProfile(form);
      setUser(res.user);
      toast.success("Profile updated");
      navigate(`/profile/${res.user._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) return toast.error("New password needs 8+ characters");
    try {
      await changePassword({ password, newPassword });
      setPassword("");
      setNewPassword("");
      toast.success("Password changed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't change password");
    }
  };

  const input = "w-full border rounded px-3 py-2";

  return (
    <div className="max-w-md mx-auto p-6 space-y-8">
      <form onSubmit={saveProfile} className="space-y-4">
        <h1 className="text-2xl font-bold">Edit profile</h1>
        <ImageInput label="Avatar" onChange={setAvatar} existingUrl={user.avatarUrl || null} />
        <input className={input} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
        <input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <textarea className={input} value={bio} onChange={(e) => setBio(e.target.value)} maxLength={200} placeholder="Bio" />
        <button disabled={saving} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
          {saving ? "Saving..." : "Save profile"}
        </button>
      </form>

      <form onSubmit={savePassword} className="space-y-4">
        <h2 className="text-lg font-semibold">Change password</h2>
        <input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Current password" required />
        <input className={input} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password" required />
        <button className="border px-4 py-2 rounded">Change password</button>
      </form>
    </div>
  );
}

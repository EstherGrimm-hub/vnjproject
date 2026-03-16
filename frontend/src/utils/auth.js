import { DEMO_USERS } from "../data/siteData";
import { getCurrentUser, saveCurrentUser } from "./storage";

const USERS_KEY = "users";

export function getUsers() {
  const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY));
  if (savedUsers && savedUsers.length) {
    return savedUsers;
  }

  localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_USERS));
  return DEMO_USERS;
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Sai email hoặc mật khẩu!"
    };
  }

  saveCurrentUser(user);

  return {
    success: true,
    user
  };
}

export function registerUser({ name, email, password }) {
  const users = getUsers();

  const existed = users.find((u) => u.email === email);

  if (existed) {
    return {
      success: false,
      message: "Email đã tồn tại, hãy đăng nhập."
    };
  }

  const newUser = {
    id: Date.now(),
    name: name || "New User",
    email,
    password,
    role: "customer"
  };

  const updatedUsers = [...users, newUser];
  saveUsers(updatedUsers);

  return {
    success: true,
    user: newUser
  };
}

export function logoutUser() {
  saveCurrentUser(null);
}

export function getLoggedInUser() {
  return getCurrentUser();
}
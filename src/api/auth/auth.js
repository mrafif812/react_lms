import api from "../api";

async function login(payload) {
  const response = await api({
    method: "post",
    url: "/login",
    data: {
      email: payload.email,
      password: payload.password,
    },
  });

  return response;
}

async function registerUser(payload) {
  const response = await api({
    method: "post",
    url: "/register",
    data: {
      name: payload.name,
      email: payload.email,
      password: payload.password,
      password_confirmation: payload.password_confirmation,
    },
  });

  return response;
}

async function getCurrentUser() {
  const response = await api({
    method: "get",
    url: "/user",
  });

  return response;
}


export { login, registerUser, getCurrentUser };

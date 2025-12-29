import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  baseURL: "http://localhost:4000", // Auth server URL
});

export const signIn = async (email, password) => {
  const { data, error } = await authClient.signIn.email({
    email,
    password,
  });
  return { data, error };
};

export const signUp = async (name, email, password) => {
  const { data, error } = await authClient.signUp.email({
    name,
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await authClient.signOut();
  return { error };
};

export const getSession = async () => {
  const { data, error } = await authClient.getSession();
  return { data, error };
};

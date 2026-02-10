import supabase from "../Supabase";

export const signUp = async (
  email: string,
  username: string,
  password: string
) => {
  return await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username: username,
      },
      emailRedirectTo: "http://localhost:5174/signIn",
    },
  });
};

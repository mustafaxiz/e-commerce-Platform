import supabase from "../Supabase";

export const sendSupportRequest = async (
  name: string,
  email: string,
  message: string
) => {
  return await supabase.from("support_requests").insert([
    { name, email, message },
  ]);
};

import { supabase } from "@/lib/supabase";

export default async function handler(req, res) {
  if (res.method !== "POST")
    return res
      .status(405)
      .json({ success: false, message: "request must be post " });

  const createData = {
    fullName: "cs",
    email: "gmail",
    subject: "booking",
    message: "hi",
  };

  const { data, error } = await supabase.from("contact").insert([createData]);
  if (error) {
    res.status(500).json({ success: false, message: "Could not create" });
    return;
  }
  res.status(200).json({ success: true, message: "Thanks for messaging" });
}

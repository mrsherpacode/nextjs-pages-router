import { supabase } from "@/lib/supabase";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res
      .status(405)
      .json({ success: false, message: "request must be post " });

  const createData = JSON.parse(req.body);

  const { data, error } = await supabase.from("contact").insert([createData]);
  if (error) {
    res
      .status(500)
      .json({ success: false, message: "Could not create , try again !" });
    return;
  }
  res.status(200).json({ success: true, message: "Thanks for messaging" });
}

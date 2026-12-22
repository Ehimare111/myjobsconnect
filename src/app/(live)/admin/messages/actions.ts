"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";

const refresh = () => revalidatePath("/admin", "layout");

export async function setMessageRead(form: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("contact_messages").update({ read: form.get("read") === "1" }).eq("id", String(form.get("id") ?? ""));
  refresh();
}

export async function deleteMessage(form: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("contact_messages").delete().eq("id", String(form.get("id") ?? ""));
  refresh();
}

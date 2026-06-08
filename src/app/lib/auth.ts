import frappe from "./frappe";

export async function getCurrentUser() {
  const res = await frappe.get(
    "/api/method/frappe.auth.get_logged_user"
  );

  return res.data.message;
}
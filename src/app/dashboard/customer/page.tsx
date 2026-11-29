import { auth, signOut } from "@/auth";

export default async function CustomerDashboard() {
  const session = await auth();
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">Customer Dashboard</h1>
      <p>{session?.user?.name} ({session?.user?.role})</p>
      <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
        <button className="mt-3 rounded border px-3 py-1">Logout</button>
      </form>
    </div>
  );
}
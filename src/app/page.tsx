
"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type FriendGroup = {
  id: string;
  name: string;
  invite_code: string;
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSignup, setIsSignup] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  const [groups, setGroups] = useState<FriendGroup[]>([]);
  const [groupName, setGroupName] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  
async function loadGroups() {
  const { data, error } = await supabase
    .from("group_members")
    .select("groups(id, name, invite_code)");

  if (error) {
    setError(error.message);
    return;
  }

  const foundGroups: FriendGroup[] = (data ?? [])
    .flatMap((item) => {
      const group = item.groups;

      if (!group) return [];

      return Array.isArray(group) ? group : [group];
    });

  setGroups(foundGroups);
}

  useEffect(() => {
    if (user) {
      loadGroups();
    } else {
      setGroups([]);
    }
  }, [user]);

  async function handleAuth() {
    setError("");
    setNotice("");
    setBusy(true);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: displayName.trim(),
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          setNotice("Welcome to Closer! Your account is ready 💗");
        } else {
          setNotice(
            "Account created! Please check your email to confirm your account."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setNotice("Welcome back! 💗");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function createGroup() {
    if (!groupName.trim()) return;

    setError("");
    setNotice("");
    setBusy(true);

    try {
      const { error } = await supabase.rpc("create_group", {
        group_name: groupName.trim(),
      });

      if (error) throw error;

      setGroupName("");
      setNotice("Your group has been created! 💗");
      await loadGroups();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create group.");
    } finally {
      setBusy(false);
    }
  }

  async function joinGroup() {
    if (!inviteCode.trim()) return;

    setError("");
    setNotice("");
    setBusy(true);

    try {
      const { error } = await supabase.rpc("join_group", {
        code: inviteCode.trim(),
      });

      if (error) throw error;

      setInviteCode("");
      setNotice("You joined the group! Welcome 💗");
      await loadGroups();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not join group.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    setNotice("You've logged out.");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading Closer... 💗
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF8FC] text-[#343044]">
      <nav className="border-b border-[#EEEAF2] bg-white px-6 py-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-3xl font-bold text-[#8E79B8]">
            closer<span className="text-[#E9A8BB]">.</span>
          </h1>

          {user && (
            <button
              onClick={logout}
              className="rounded-xl bg-[#F0EAF8] px-4 py-2 text-sm font-medium text-[#8069A5]"
            >
              Log out
            </button>
          )}
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-5 py-12">

        {!user ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#EEE7F4] bg-white p-8 shadow-sm">

            <div className="mb-7 text-center">
              <div className="mb-4 text-5xl">💗</div>
              <h2 className="text-3xl font-bold">
                {isSignup ? "Join Closer" : "Welcome back"}
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                {isSignup
                  ? "A little closer, every day."
                  : "Your people are waiting for you."}
              </p>
            </div>

            {isSignup && (
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                maxLength={40}
                className="mb-3 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#A48CC8]"
              />
            )}

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              autoComplete="email"
              className="mb-3 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#A48CC8]"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (at least 8 characters)"
              autoComplete={isSignup ? "new-password" : "current-password"}
              className="mb-5 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#A48CC8]"
            />

            <button
              onClick={handleAuth}
              disabled={
                busy ||
                !email.trim() ||
                password.length < 8 ||
                (isSignup && !displayName.trim())
              }
              className="w-full rounded-xl bg-[#927CB5] py-4 font-semibold text-white transition hover:bg-[#80699F] disabled:opacity-40"
            >
              {busy
                ? "Please wait..."
                : isSignup
                  ? "Create my account 💗"
                  : "Log in"}
            </button>

            <p className="mt-6 text-center text-sm text-gray-500">
              {isSignup
                ? "Already have an account?"
                : "Don't have an account yet?"}
              {" "}
              <button
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError("");
                  setNotice("");
                }}
                className="font-semibold text-[#8E79B8]"
              >
                {isSignup ? "Log in" : "Sign up"}
              </button>
            </p>
          </div>
        ) : (
          <>
            <section className="mb-10">
              <p className="mb-2 text-sm text-[#9B8BAA]">
                YOUR LITTLE CORNER OF THE INTERNET 💗
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Welcome to Closer ☀️
              </h2>
              <p className="mt-2 text-gray-500">
                Logged in as {user.email}
              </p>
            </section>

            <section className="mb-7 grid gap-5 md:grid-cols-2">

              <div className="rounded-3xl border border-[#EEE7F4] bg-white p-6 shadow-sm">
                <div className="mb-4 text-3xl">✨</div>
                <h3 className="text-xl font-bold">Create a group</h3>
                <p className="mb-5 mt-2 text-sm text-gray-500">
                  Make a little space for your favorite people.
                </p>

                <input
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Group name"
                  maxLength={40}
                  className="mb-3 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-[#A48CC8]"
                />

                <button
                  onClick={createGroup}
                  disabled={busy || groupName.trim().length < 2}
                  className="w-full rounded-xl bg-[#927CB5] py-3 font-semibold text-white disabled:opacity-40"
                >
                  Create my group 💗
                </button>
              </div>

              <div className="rounded-3xl border border-[#EEE7F4] bg-white p-6 shadow-sm">
                <div className="mb-4 text-3xl">🫂</div>
                <h3 className="text-xl font-bold">Join a group</h3>
                <p className="mb-5 mt-2 text-sm text-gray-500">
                  Have an invitation code? Join your friends!
                </p>

                <input
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Enter invitation code"
                  className="mb-3 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-[#A48CC8]"
                />

                <button
                  onClick={joinGroup}
                  disabled={busy || !inviteCode.trim()}
                  className="w-full rounded-xl bg-[#F0EAF8] py-3 font-semibold text-[#8069A5] disabled:opacity-40"
                >
                  Join group
                </button>
              </div>
            </section>

            <section className="rounded-3xl border border-[#EEE7F4] bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-2xl font-bold">
                Your groups 💗
              </h3>

              {groups.length === 0 ? (
                <div className="rounded-2xl bg-[#FAF8FC] p-8 text-center">
                  <div className="mb-3 text-4xl">👥</div>
                  <p className="font-semibold">Your groups will appear here.</p>
                  <p className="mt-2 text-sm text-gray-500">
                    Create your first group or join a friend's group.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {groups.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-2xl bg-[#FAF8FC] p-5"
                    >
                      <h4 className="font-bold">{group.name}</h4>
                      <p className="mt-2 text-xs text-gray-500">
                        Invitation code
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-3">
                        <code className="font-semibold text-[#8069A5]">
                          {group.invite_code}
                        </code>
                        <button
                          onClick={() =>
                            navigator.clipboard.writeText(group.invite_code)
                          }
                          className="rounded-lg bg-[#EDE5F8] px-3 py-2 text-xs font-semibold text-[#8069A5]"
                        >
                          Copy code
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {(error || notice) && (
          <div
            role="status"
            className={`mx-auto mt-5 max-w-md rounded-xl p-4 text-center text-sm ${
              error
                ? "bg-red-50 text-red-700"
                : "bg-green-50 text-green-700"
            }`}
          >
            {error || notice}
          </div>
        )}

        <footer className="py-12 text-center text-sm text-gray-400">
          made with 💗 · closer
        </footer>
      </div>
    </main>
  );
}

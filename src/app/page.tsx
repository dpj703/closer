
"use client";

import { useState } from "react";

const moods = [
  { emoji: "😊", name: "Happy", color: "#FFF0CC" },
  { emoji: "😌", name: "Calm", color: "#E4F1E7" },
  { emoji: "😐", name: "Okay", color: "#EAE6FA" },
  { emoji: "😔", name: "Sad", color: "#E4EAFB" },
  { emoji: "😰", name: "Stressed", color: "#FCE3E7" },
  { emoji: "😴", name: "Tired", color: "#F0E3F5" },
];

const initialFriends = [
  {
    name: "Sophia",
    emoji: "👩🏻",
    mood: "Sad",
    status: "Feeling a little lonely today.",
    color: "#E4EAFB",
  },
  {
    name: "Mia",
    emoji: "👩🏽",
    mood: "Happy",
    status: "Had such a good day!",
    color: "#FFF0CC",
  },
  {
    name: "Emma",
    emoji: "👩🏼",
    mood: "Tired",
    status: "School has been exhausting.",
    color: "#F0E3F5",
  },
];

export default function Home() {
  const [myMood, setMyMood] = useState("Happy");
  const [friends] = useState(initialFriends);
  const [message, setMessage] = useState("");
  const [selectedFriend, setSelectedFriend] = useState("");
  const [sent, setSent] = useState(false);

  const [note, setNote] = useState("");
  const [moodSaved, setMoodSaved] = useState(false);

  function sendCheckIn() {
    if (!message.trim()) return;
    setSent(true);
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-[#FAF8FC] text-[#343044]">

      {/* Navigation */}
      <nav className="sticky top-0 z-30 border-b border-[#EEEAF2] bg-white/90 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-[#8E79B8]">
            closer<span className="text-[#E9A8BB]">.</span>
          </h1>

          <div className="flex items-center gap-5 text-sm">
            <a href="#" className="font-medium text-[#8E79B8]">
              Home
            </a>
            <a href="#friends" className="hidden text-gray-500 sm:block">
              Friends
            </a>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEE6FA] text-lg">
              👤
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">

        {/* Welcome */}
        <section className="mb-9">
          <p className="mb-2 text-sm font-medium tracking-wider text-[#9B8BAA]">
            YOUR LITTLE CORNER OF THE INTERNET 💗
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Good morning, Alex ☀️
          </h2>

          <p className="mt-2 text-gray-500">
            A little check-in can mean a lot.
          </p>
        </section>

        {/* Mood selector */}
        <section className="mb-8 rounded-3xl border border-[#EEE7F4] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h3 className="text-xl font-semibold">
              How are you feeling today?
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Your feelings deserve a little space.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {moods.map((mood) => (
              <button
                key={mood.name}
                onClick={() => {
                  setMyMood(mood.name);
                  setMoodSaved(false);
                }}
                className={`rounded-2xl p-4 transition hover:-translate-y-1 ${
                  myMood === mood.name
                    ? "ring-2 ring-[#A48CC8]"
                    : "border border-gray-100"
                }`}
                style={{ backgroundColor: mood.color }}
              >
                <div className="text-3xl">{mood.emoji}</div>
                <div className="mt-2 text-sm font-medium">
                  {mood.name}
                </div>
              </button>
            ))}
          </div>

          <textarea
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              setMoodSaved(false);
            }}
            maxLength={120}
            placeholder="Want to share a little more? (Optional)"
            className="mt-5 w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-[#A48CC8]"
            rows={2}
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#8E79B8]">
              Your mood: {myMood} 💗
            </p>

            <button
              onClick={() => setMoodSaved(true)}
              className="rounded-xl bg-[#927CB5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#80699F]"
            >
              Save my mood
            </button>
          </div>

          {moodSaved && (
            <p className="mt-3 text-sm text-green-700">
              ✓ Your mood has been saved in this demo!
            </p>
          )}
        </section>

        {/* Friends */}
        <section id="friends" className="mb-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-bold">Your people 💗</h3>
              <p className="mt-1 text-sm text-gray-500">
                Your friends are a little closer here.
              </p>
            </div>

            <span className="rounded-full bg-[#EEE6FA] px-4 py-2 text-sm text-[#8069A5]">
              The Girls · 4 members
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {friends.map((friend) => (
              <div
                key={friend.name}
                className="rounded-3xl border border-[#EEE7F4] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                    style={{ backgroundColor: friend.color }}
                  >
                    {friend.emoji}
                  </div>

                  <div>
                    <h4 className="font-semibold">{friend.name}</h4>
                    <p className="text-xs text-gray-400">
                      {friend.mood}
                    </p>
                  </div>
                </div>

                <p className="my-5 text-sm text-gray-500">
                  {friend.status}
                </p>

                <button
                  onClick={() => {
                    setSelectedFriend(friend.name);
                    setSent(false);
                  }}
                  className="w-full rounded-xl bg-[#F0EAF8] py-3 text-sm font-semibold text-[#8069A5] transition hover:bg-[#E8DDF5]"
                >
                  💗 Check in
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Friendship prompt */}
        <section className="rounded-3xl bg-gradient-to-r from-[#EDE5F8] to-[#FCEAF0] p-7 sm:p-9">
          <p className="text-sm font-medium text-[#9277B0]">
            A LITTLE REMINDER ✨
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Small moments make strong friendships.
          </h3>

          <p className="mt-2 text-sm text-[#806E91]">
            Reach out, share a smile, and remind someone they're not alone.
          </p>
        </section>

        <footer className="py-10 text-center text-sm text-gray-400">
          made with 💗 · closer
        </footer>
      </div>

      {/* Check-in popup */}
      {selectedFriend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-5">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-xl">

            <button
              onClick={() => setSelectedFriend("")}
              className="float-right text-gray-400"
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold">
              Check in with {selectedFriend} 💗
            </h3>

            <p className="mb-5 mt-2 text-sm text-gray-500">
              Sometimes knowing someone cares makes all the difference.
            </p>

            {sent ? (
              <div className="rounded-2xl bg-[#E9F4E9] p-5 text-center text-green-800">
                <div className="text-3xl">💗</div>
                Your message was added to this demo!
              </div>
            ) : (
              <>
                <div className="mb-4 flex flex-col gap-2">
                  {[
                    "Hey, I'm here if you need me 💗",
                    "Want to talk about it? 🫂",
                    "Want to hang out sometime? ☀️",
                  ].map((text) => (
                    <button
                      key={text}
                      onClick={() => setMessage(text)}
                      className="rounded-xl bg-[#F6F2FA] p-3 text-left text-sm hover:bg-[#EEE6FA]"
                    >
                      {text}
                    </button>
                  ))}
                </div>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your own message..."
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#A48CC8]"
                  rows={3}
                />

                <button
                  onClick={sendCheckIn}
                  disabled={!message.trim()}
                  className="mt-4 w-full rounded-xl bg-[#927CB5] py-3 font-semibold text-white transition hover:bg-[#80699F] disabled:opacity-40"
                >
                  Send some love 💗
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}


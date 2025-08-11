"use client";
import React from "react";
import { useState } from "react";
import { SendMail, BackToHome } from "@/components/UI/Buttons";
import BlurText from "@/blocks/TextAnimations/BlurText/BlurText";

export default function page() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    const res = await fetch("/api/sendMail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json(); // ✅ now works because API returns JSON
    console.log(data);
  };

  return (
    <div className="bg-[var(--bg-70)] w-full rounded-2xl container p-2 flex flex-col md:gap-20 gap-10 py-10 px-10">
      <div className="flex flex-col gap-3">
        <BlurText
          text="Sending Email"
          delay={150}
          animateBy="words"
          direction="top"
          className="text-4xl font-semibold text-[20px] md:text-[25px]"
        />
        <span className="opacity-70 text-[12px]">
          Got a project to do? reach out now 👻
        </span>
      </div>
      <div className="flex justify-center items-center flex-col">
        <div className="  flex flex-col justify-center items-center">
          <div className="flex flex-row items-center gap-3 w-full">
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Name"
              className="bg-[var(--bg-50)] p-3 rounded-xl w-1/2 outline-none shadow-md"
              value={form.name}
              onChange={(e) => handleFormChange(e)}
            />
            <input
              type="email"
              name="email"
              id="Email"
              placeholder="Email"
              className="bg-[var(--bg-50)] p-3 rounded-xl w-1/2 outline-none shadow-md"
              value={form.email}
              onChange={(e) => handleFormChange(e)}
            />
          </div>
          <textarea
            name="message"
            id="message"
            placeholder="Write your message or Describe your project "
            rows={8}
            className="bg-[var(--bg-50)] p-3 rounded-xl w-full mt-3 resize-none outline-none shadow-md"
            value={form.message}
            onChange={handleFormChange}></textarea>
        </div>
        <div className="flex md:flex-row flex-col-reverse items-center gap-3 mt-10">
          <div>
            <BackToHome />
          </div>
          <div onClick={() => handleSubmit()}>
            <SendMail />
          </div>
        </div>
      </div>
    </div>
  );
}

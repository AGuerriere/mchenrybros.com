"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import useWeb3Forms from "@web3forms/react";
import { useRouter } from "next/navigation";

export default function Contact() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm({
    mode: "onTouched",
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState("");

  // Please update the Access Key in the .env
  const apiKey = process.env.PUBLIC_ACCESS_KEY || "f330a545-cb08-4408-9b88-36a0818bd3f5";

  const { submit: onSubmit } = useWeb3Forms({
    access_key: apiKey,
    settings: {
      from_name: "Mind Technica",
      subject: "New Contact Message from your Website",
    },
    onSuccess: (msg, data) => {
      setIsSuccess(true);
      setMessage(msg);
      reset();
      router.push('./success');
    },
    onError: (msg, data) => {
      setIsSuccess(false);
      setMessage(msg);
    },
  });

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
        <input
          {...register("botcheck")}
          type="checkbox"
          className="hidden"
          style={{ display: "none" }}></input>
        <input
          type="hidden"
          {...register("redirect")}
          value="./success" />

        <div>
          <label htmlFor="yourname" className="mb-1.5 block font-medium">Name</label>
          <input
            {...register("name", { required: true })}
            className="field"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            id="yourname" />
          {errors.name && <p className="mt-1 text-sm text-red-700">Please enter your name.</p>}
        </div>

        <div>
          <label htmlFor="youremail" className="mb-1.5 block font-medium">Email</label>
          <input
            {...register("email", { required: true })}
            className="field"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            id="youremail" />
          {errors.email && <p className="mt-1 text-sm text-red-700">Please enter your email.</p>}
        </div>

        <div>
          <label htmlFor="whatservice" className="mb-1.5 block font-medium">Mobile number</label>
          <input
            {...register("whatservice", { required: true })}
            className="field"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.whatservice}
            id="whatservice" />
          {errors.whatservice && <p className="mt-1 text-sm text-red-700">Please enter your mobile number.</p>}
        </div>

        <div>
          <label htmlFor="yourmessage" className="mb-1.5 block font-medium">Message</label>
          <textarea
            {...register("message", { required: true })}
            className="field"
            rows={5}
            aria-invalid={!!errors.message}
            id="yourmessage" />
          {errors.message && <p className="mt-1 text-sm text-red-700">Please write a message.</p>}
        </div>

        <button disabled={isSubmitting} className="btn w-full bg-forest text-white hover:bg-forest-light disabled:opacity-60">
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </form>

      {isSubmitSuccessful && isSuccess && (
        <div className="mt-3 text-sm text-center text-green-700">
          {message || "Success. Message sent successfully"}
        </div>
      )}
      {isSubmitSuccessful && !isSuccess && (
        <div className="mt-3 text-sm text-center text-red-700">
          {message || "Something went wrong. Please try later."}
        </div>
      )}
    </>
  );
}

"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import golbal from "@/app/globals.css";

export default function ContactPage() {
    const [success, setSuccess] = useState(false);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSuccess(true);
    }

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-[#121212]">
            <main className="container mx-auto py-8">
                <p className="text-sm font-medium text-indigo-600">Get In Touch</p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                    How Can We Help You?
                </h1>
                <p className="mt-3 text-gray-700 dark:text-gray-300">
                    We value your feedback and inquiries. Please fill out the form below,
                    and our team will get back to you as soon as possible.
                </p>

                <section className="container-main py-16">
                    <div>
                        <h2 className="section-title">Contact Us</h2>
                        <p className="mt-3 text-gray-500">
                            We would love to hear from you! Please fill out the form below,
                            and we will get back to you as soon as possible.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 max-w-xl">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />

                            <label
                                htmlFor="email"
                                className="mt-4 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />

                            <label
                                htmlFor="message"
                                className="mt-4 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />

                            <button
                                type="submit"
                                className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>

                    {success && (
                        <div className="mt-4 rounded-md bg-green-100 p-4 text-green-800">
                            Thank you! Your message has been sent.
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

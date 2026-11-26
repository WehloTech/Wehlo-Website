import { Link, usePage } from "@inertiajs/react";
import SeoHead from "@/components/SeoHead";
import MainLayout from "@/Layouts/MainLayout";
import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import React, { useEffect, useRef } from "react";
import { useHighlightQuery } from "@/hooks/useHighlightQuery";
import { INQUIRY_EMAIL, generalInquiryMailto } from "@/data/contact";

export default function ContactUs() {
    const { url } = usePage(); // Get the current URL from Inertia
    const queryParams = new URLSearchParams(window.location.search);
    const searchQuery = queryParams.get("q"); // Get the 'q' parameter from the URL

    // Ref to store the first highlighted element
    const firstHighlightRef = useRef(null);

    // Function to highlight text
    const highlightText = (text, query) => {
        if (!query || query.trim() === "") {
            return text; // No query, return original text
        }
        const parts = [];
        const regex = new RegExp(`(${query})`, "gi"); // Case-insensitive global search
        let lastIndex = 0;
        let match;

        while ((match = regex.exec(text)) !== null) {
            // Add text before the match
            if (match.index > lastIndex) {
                parts.push(text.substring(lastIndex, match.index));
            }
            // Add the highlighted match
            parts.push(
                <mark
                    key={match.index} // Use index as key for simplicity, consider a more unique key if list order changes
                    className="px-1 bg-yellow-300 rounded" // Tailwind class for highlighting
                    ref={firstHighlightRef.current ? null : firstHighlightRef} // Assign ref only to the first match
                >
                    {match[0]}
                </mark>
            );
            lastIndex = regex.lastIndex;
        }
        // Add any remaining text after the last match
        if (lastIndex < text.length) {
            parts.push(text.substring(lastIndex));
        }
        return <>{parts}</>;
    };

    useEffect(() => {
        // Scroll to the first highlighted element if it exists
        if (firstHighlightRef.current) {
            firstHighlightRef.current.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        }
    }, [searchQuery]); // Re-run effect when searchQuery changes

    useHighlightQuery(); // <-- This enables highlighting

    return (
        <MainLayout>
            <SeoHead />
            <div className="space-y-12">
                <section className="relative overflow-hidden">
                    <div className="absolute inset-0 z-0 overflow-hidden">
                        <motion.img
                            src="/images/bg element.webp"
                            alt=""
                            className="absolute object-cover object-top"
                            animate={{ rotate: 360 }}
                            transition={{
                                repeat: Infinity,
                                duration: 60,
                                ease: "linear",
                            }}
                        />
                    </div>
                    <div className="container relative max-w-screen-xl px-4 pt-8 mx-auto">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                            <div className="space-y-4">
                                <div className="flex">
                                    <span className="flex items-center px-4 py-2 space-x-2 text-sm border border-black rounded-full">
                                        <span>
                                            <button className="bg-black rounded-full size-2"></button>
                                        </span>
                                        <span>Contact Info</span>
                                    </span>
                                </div>
                                <h1 className="text-2xl font-bold text-blue-700">
                                    {highlightText(
                                        "Get in Touch with WEHLO",
                                        searchQuery
                                    )}
                                </h1>
                                <p>
                                    {highlightText(
                                        "We're here to answer your questions, discuss partnerships, and support your monitoring needs.",
                                        searchQuery
                                    )}
                                </p>
                                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-2 bg-blue-100 rounded-full">
                                            <img
                                                src="/images/Contact Us/icon call us.svg"
                                                alt=""
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-2 ">
                                            <span className="font-bold ">
                                                {highlightText(
                                                    "Call Us",
                                                    searchQuery
                                                )}
                                            </span>
                                            <span className="text-sm text-blue-700">
                                                {highlightText(
                                                    "(02) 8 7167089  / (02) 8 734 9206",
                                                    searchQuery
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="p-2 bg-blue-100 rounded-full">
                                            <img
                                                src="/images/Contact Us/icon clock.svg"
                                                alt=""
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-2 ">
                                            <span className="font-bold ">
                                                {highlightText(
                                                    "Send Us an Email",
                                                    searchQuery
                                                )}
                                            </span>
                                            <a
                                                href={generalInquiryMailto}
                                                className="text-sm text-blue-700 hover:underline"
                                            >
                                                {highlightText(
                                                    INQUIRY_EMAIL,
                                                    searchQuery
                                                )}
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="p-2 bg-blue-100 rounded-full">
                                            <img
                                                src="/images/Contact Us/icon clock.svg"
                                                alt=""
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-2 ">
                                            <span className="font-bold ">
                                                {highlightText(
                                                    "Business Hours",
                                                    searchQuery
                                                )}
                                            </span>
                                            <span className="text-sm text-blue-700">
                                                {highlightText(
                                                    "Mon-Fri: 8AM-5PM",
                                                    searchQuery
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="p-2 bg-blue-100 rounded-full">
                                            <img
                                                src="/images/Contact Us/icon office address.svg"
                                                alt=""
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-2">
                                            <span className="font-bold ">
                                                {highlightText(
                                                    "Office Address",
                                                    searchQuery
                                                )}
                                            </span>
                                            <span className="text-sm text-blue-700">
                                                {highlightText(
                                                    "Unit A, 6th Floor  Salamin Building,",
                                                    searchQuery
                                                )}
                                                <br />
                                                {highlightText(
                                                    "197 Salcedo St., Legaspi Village, Makati City, Philippines",
                                                    searchQuery
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h1 className="font-semibold">
                                        {highlightText(
                                            "Follow Us on Social Media",
                                            searchQuery
                                        )}
                                    </h1>
                                    <ul className="flex items-center space-x-2 text-blue-700 ">
                                        <li>
                                            <div className="p-2 border border-blue-700 rounded-full">
                                                <Facebook />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="p-2 border border-blue-700 rounded-full">
                                                <Instagram />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="p-2 border border-blue-700 rounded-full">
                                                <Linkedin />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="p-2 border border-blue-700 rounded-full">
                                                <Facebook />
                                            </div>
                                        </li>
                                        <li>
                                            <div className="p-2 border border-blue-700 rounded-full">
                                                <Facebook />
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex flex-col justify-center p-6 space-y-5 bg-[#f1f1f1] rounded-xl md:p-8">
                                <div className="flex">
                                    <span className="flex items-center px-4 py-2 space-x-2 text-sm bg-white border border-black rounded-full">
                                        <span className="bg-black rounded-full size-2" aria-hidden="true"></span>
                                        <span>Email Us</span>
                                    </span>
                                </div>
                                <h2 className="text-3xl font-bold text-blue-700">
                                    {highlightText(
                                        "Send Us an Email",
                                        searchQuery
                                    )}
                                </h2>
                                <p>
                                    {highlightText(
                                        "Email your inquiries, partnership ideas, or feedback and our team will respond within 1-2 business days.",
                                        searchQuery
                                    )}
                                </p>
                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <a
                                        href={generalInquiryMailto}
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white transition-colors bg-blue-700 rounded-full min-h-11 hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                    >
                                        <Mail className="size-5" aria-hidden="true" />
                                        Email an Inquiry
                                    </a>
                                    <Link
                                        href="/weather-stations#aws-quote"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-blue-700 transition-colors bg-white border border-blue-700 rounded-full min-h-11 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                                    >
                                        Request a Quotation
                                    </Link>
                                </div>
                                <p className="text-sm text-gray-600 break-words">
                                    Opens your email app addressed to{" "}
                                    <a href={generalInquiryMailto} className="font-semibold text-blue-700 underline underline-offset-2">
                                        {INQUIRY_EMAIL}
                                    </a>
                                    . If it doesn't open, email us directly at that address.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d73922.90187078266!2d120.93836015231696!3d14.596577749809615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca03571ec38b%3A0x69d1d5751069c11f!2sManila%2C%20Metro%20Manila!5e1!3m2!1sen!2sph!4v1747643378624!5m2!1sen!2sph"
                        className="w-full"
                        height="300"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </section>

                <section>
                    <div className="container max-w-screen-xl mx-auto">
                        <hr className="border border-black" />
                    </div>
                </section>
            </div>
        </MainLayout>
    );
}

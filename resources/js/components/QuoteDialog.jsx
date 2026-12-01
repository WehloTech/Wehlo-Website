import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import axios from "axios";
import clsx from "clsx";
import { ArrowLeft, Check, CheckCircle2, Loader2, Minus, Plus, X } from "lucide-react";
import { procurementPaths, stationPackages } from "@/data/weatherStations";

const MAX_QTY = 99;
const FOCUS =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]";
const FIELD = clsx(
    "min-h-[44px] w-full rounded-[10px] border border-slate-300 bg-white px-3 text-[15px] font-normal text-slate-900 placeholder:text-slate-400",
    FOCUS
);
const LABEL = "grid gap-1.5 text-[14px] font-semibold text-slate-900";
const PRIMARY_BTN = clsx(
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1d4ed8] bg-[#1d4ed8] px-6 py-2.5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[#1e40af] disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-300",
    FOCUS
);
const SECONDARY_BTN = clsx(
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[15px] font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-50",
    FOCUS
);

const EMPTY_CONTACT = {
    name: "",
    position: "",
    organization: "",
    email: "",
    phone: "",
    location: "",
    notes: "",
};

function Optional() {
    return <small className="font-normal text-slate-500">(optional)</small>;
}

/**
 * Quotation request pop-up: choose stations, fill in contact details, review and
 * agree, then the server emails the request to the WEHLO inquiries inbox.
 */
export default function QuoteDialog({ open, onOpenChange, initialPackageId = null }) {
    const [step, setStep] = useState("details");
    const [quantities, setQuantities] = useState({ core: 1 });
    const [procurement, setProcurement] = useState(procurementPaths[0]);
    const [contact, setContact] = useState(EMPTY_CONTACT);
    const [website, setWebsite] = useState("");
    const [agree, setAgree] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");

    // Each time the dialog opens, return to the details step and preselect the
    // package whose button opened it (if any).
    useEffect(() => {
        if (!open) return;
        setStep("details");
        setError("");
        setAgree(false);
        if (initialPackageId) {
            setQuantities((current) => ({
                ...current,
                [initialPackageId]: Math.max(1, current[initialPackageId] || 0),
            }));
        }
    }, [open, initialPackageId]);

    const selected = stationPackages.filter((pkg) => (quantities[pkg.id] || 0) > 0);
    const totalUnits = selected.reduce((sum, pkg) => sum + quantities[pkg.id], 0);

    const setQty = (id, qty) =>
        setQuantities((current) => ({ ...current, [id]: Math.max(0, Math.min(MAX_QTY, qty)) }));
    const updateContact = (field) => (event) =>
        setContact((current) => ({ ...current, [field]: event.target.value }));

    function handleReview(event) {
        event.preventDefault();
        if (totalUnits === 0) return;
        setError("");
        setAgree(false);
        setStep("review");
    }

    async function handleSend() {
        if (!agree || sending) return;
        setSending(true);
        setError("");
        try {
            await axios.post("/quotation-request", {
                items: selected.map((pkg) => ({ name: pkg.name, quantity: quantities[pkg.id] })),
                procurement,
                ...contact,
                website,
                agree: true,
            });
            setStep("sent");
            setQuantities({ core: 1 });
            setContact(EMPTY_CONTACT);
            setProcurement(procurementPaths[0]);
        } catch (err) {
            const status = err?.response?.status;
            if (status === 422) {
                const first = Object.values(err.response.data?.errors ?? {})[0];
                setError(first?.[0] ?? "Please check your details and try again.");
            } else if (status === 429) {
                setError("Too many requests. Please wait a minute and try again.");
            } else {
                setError(
                    err?.response?.data?.message ??
                        "We could not send your request right now. Please try again in a few minutes."
                );
            }
        } finally {
            setSending(false);
        }
    }

    const titles = {
        details: "Request a quotation",
        review: "Review your request",
        sent: "Request sent",
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
                <Dialog.Content
                    className="fixed inset-x-0 bottom-0 z-[61] flex max-h-[92svh] flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:max-h-[88vh] sm:w-[min(720px,calc(100%-32px))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl"
                >
                    <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7">
                        <div>
                            <Dialog.Title className="m-0 text-[20px] font-bold leading-tight tracking-[-0.015em] text-slate-900">
                                {titles[step]}
                            </Dialog.Title>
                            <Dialog.Description
                                className="m-0 mt-1 text-[14px] leading-[1.5] text-slate-600"
                            >
                                {step === "details" &&
                                    "Choose your stations and tell us who to send the quotation to."}
                                {step === "review" && "Check the details below before sending."}
                                {step === "sent" && "Our team will reply with a formal quotation."}
                            </Dialog.Description>
                        </div>
                        <Dialog.Close
                            className={clsx(
                                "-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                                FOCUS
                            )}
                            aria-label="Close"
                        >
                            <X className="size-5" aria-hidden="true" />
                        </Dialog.Close>
                    </div>

                    {step === "details" && (
                        <form
                            onSubmit={handleReview}
                            className="flex min-h-0 flex-1 flex-col"
                            noValidate={false}
                        >
                            <div className="grid min-h-0 flex-1 gap-7 overflow-y-auto px-5 py-5 sm:px-7">
                                <fieldset className="m-0 grid min-w-0 gap-3 border-0 p-0">
                                    <legend className="mb-2 p-0 text-[13px] font-bold uppercase tracking-[0.04em] text-slate-900">
                                        1. Stations and quantity
                                    </legend>
                                    {stationPackages.map((pkg) => {
                                        const qty = quantities[pkg.id] || 0;
                                        return (
                                            <div
                                                key={pkg.id}
                                                className={clsx(
                                                    "flex items-center justify-between gap-4 rounded-xl border p-4 transition-[border-color,box-shadow] duration-150",
                                                    qty > 0
                                                        ? "border-[#1d4ed8] shadow-[0_0_0_1px_#1d4ed8]"
                                                        : "border-slate-200"
                                                )}
                                            >
                                                <div className="min-w-0">
                                                    <h3 className="m-0 text-[16px] font-bold leading-[1.4] text-slate-900">
                                                        {pkg.name}
                                                    </h3>
                                                    <p className="m-0 mt-0.5 text-pretty text-[13px] leading-[1.5] text-slate-600">
                                                        {pkg.summary}
                                                    </p>
                                                </div>
                                                <div
                                                    className="inline-flex flex-none items-center rounded-full border border-slate-300 bg-white"
                                                    role="group"
                                                    aria-label={`${pkg.name} quantity`}
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => setQty(pkg.id, qty - 1)}
                                                        disabled={qty === 0}
                                                        aria-label={`Remove one ${pkg.name}`}
                                                        className={clsx(
                                                            "inline-flex size-10 items-center justify-center rounded-full text-[#1d4ed8] disabled:cursor-not-allowed disabled:text-slate-300",
                                                            FOCUS
                                                        )}
                                                    >
                                                        <Minus className="size-4" aria-hidden="true" />
                                                    </button>
                                                    <output
                                                        aria-live="polite"
                                                        className="min-w-[2ch] text-center font-bold tabular-nums text-slate-900"
                                                    >
                                                        {qty}
                                                    </output>
                                                    <button
                                                        type="button"
                                                        onClick={() => setQty(pkg.id, qty + 1)}
                                                        disabled={qty === MAX_QTY}
                                                        aria-label={`Add one ${pkg.name}`}
                                                        className={clsx(
                                                            "inline-flex size-10 items-center justify-center rounded-full text-[#1d4ed8] disabled:cursor-not-allowed disabled:text-slate-300",
                                                            FOCUS
                                                        )}
                                                    >
                                                        <Plus className="size-4" aria-hidden="true" />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {totalUnits === 0 && (
                                        <p className="m-0 text-[13px] text-amber-700">
                                            Add at least one station to continue.
                                        </p>
                                    )}
                                </fieldset>

                                <fieldset className="m-0 grid min-w-0 gap-4 border-0 p-0 sm:grid-cols-2">
                                    <legend className="mb-2 p-0 text-[13px] font-bold uppercase tracking-[0.04em] text-slate-900">
                                        2. Project
                                    </legend>
                                    <label className={LABEL}>
                                        <span>Procurement or funding</span>
                                        <select
                                            value={procurement}
                                            onChange={(e) => setProcurement(e.target.value)}
                                            className={FIELD}
                                        >
                                            {procurementPaths.map((path) => (
                                                <option key={path}>{path}</option>
                                            ))}
                                        </select>
                                    </label>
                                    <label className={LABEL}>
                                        <span>
                                            Project location <Optional />
                                        </span>
                                        <input
                                            type="text"
                                            value={contact.location}
                                            onChange={updateContact("location")}
                                            placeholder="e.g. Guiuan, Eastern Samar"
                                            maxLength={120}
                                            className={FIELD}
                                        />
                                    </label>
                                </fieldset>

                                <fieldset className="m-0 grid min-w-0 gap-4 border-0 p-0 sm:grid-cols-2">
                                    <legend className="mb-2 p-0 text-[13px] font-bold uppercase tracking-[0.04em] text-slate-900">
                                        3. Your details
                                    </legend>
                                    <label className={LABEL}>
                                        <span>Full name</span>
                                        <input
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={contact.name}
                                            onChange={updateContact("name")}
                                            maxLength={120}
                                            className={FIELD}
                                        />
                                    </label>
                                    <label className={LABEL}>
                                        <span>
                                            Position <Optional />
                                        </span>
                                        <input
                                            type="text"
                                            autoComplete="organization-title"
                                            value={contact.position}
                                            onChange={updateContact("position")}
                                            maxLength={120}
                                            className={FIELD}
                                        />
                                    </label>
                                    <label className={LABEL}>
                                        <span>Organization or LGU</span>
                                        <input
                                            type="text"
                                            required
                                            autoComplete="organization"
                                            value={contact.organization}
                                            onChange={updateContact("organization")}
                                            maxLength={160}
                                            className={FIELD}
                                        />
                                    </label>
                                    <label className={LABEL}>
                                        <span>Email</span>
                                        <input
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={contact.email}
                                            onChange={updateContact("email")}
                                            maxLength={160}
                                            className={FIELD}
                                        />
                                    </label>
                                    <label className={LABEL}>
                                        <span>
                                            Contact number <Optional />
                                        </span>
                                        <input
                                            type="tel"
                                            autoComplete="tel"
                                            value={contact.phone}
                                            onChange={updateContact("phone")}
                                            maxLength={40}
                                            className={FIELD}
                                        />
                                    </label>
                                    <label className={clsx(LABEL, "sm:col-span-2")}>
                                        <span>
                                            Site notes, timeline, or budget year <Optional />
                                        </span>
                                        <textarea
                                            value={contact.notes}
                                            onChange={updateContact("notes")}
                                            rows={3}
                                            maxLength={2000}
                                            className={clsx(FIELD, "py-2.5")}
                                        />
                                    </label>
                                    {/* Honeypot for bots, hidden from people and assistive tech. */}
                                    <input
                                        type="text"
                                        name="website"
                                        value={website}
                                        onChange={(e) => setWebsite(e.target.value)}
                                        tabIndex={-1}
                                        autoComplete="off"
                                        aria-hidden="true"
                                        className="absolute -left-[9999px] size-px opacity-0"
                                    />
                                </fieldset>
                            </div>

                            <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:px-7">
                                <span className="text-[14px] text-slate-600">
                                    <span className="font-bold tabular-nums text-slate-900">
                                        {totalUnits}
                                    </span>{" "}
                                    station{totalUnits === 1 ? "" : "s"} selected
                                </span>
                                <button type="submit" disabled={totalUnits === 0} className={PRIMARY_BTN}>
                                    Review request
                                </button>
                            </div>
                        </form>
                    )}

                    {step === "review" && (
                        <div className="flex min-h-0 flex-1 flex-col">
                            <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto px-5 py-5 sm:px-7">
                                <dl className="m-0 grid gap-4 rounded-xl bg-slate-50 p-5 text-[14px]">
                                    <div>
                                        <dt className="font-semibold text-slate-500">Stations</dt>
                                        <dd className="m-0 mt-1">
                                            <ul className="m-0 grid list-none gap-1 p-0">
                                                {selected.map((pkg) => (
                                                    <li
                                                        key={pkg.id}
                                                        className="flex justify-between gap-3 text-slate-900"
                                                    >
                                                        <span>{pkg.name}</span>
                                                        <span className="font-bold tabular-nums">
                                                            &times; {quantities[pkg.id]}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </dd>
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <dt className="font-semibold text-slate-500">Procurement</dt>
                                            <dd className="m-0 mt-1 text-slate-900">{procurement}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-slate-500">Location</dt>
                                            <dd className="m-0 mt-1 text-slate-900">
                                                {contact.location || "Not specified"}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-slate-500">Contact</dt>
                                            <dd className="m-0 mt-1 text-slate-900 [overflow-wrap:anywhere]">
                                                {contact.name}
                                                {contact.position && `, ${contact.position}`}
                                                <br />
                                                {contact.organization}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-slate-500">Reply to</dt>
                                            <dd className="m-0 mt-1 text-slate-900 [overflow-wrap:anywhere]">
                                                {contact.email}
                                                {contact.phone && (
                                                    <>
                                                        <br />
                                                        {contact.phone}
                                                    </>
                                                )}
                                            </dd>
                                        </div>
                                    </div>
                                    {contact.notes && (
                                        <div>
                                            <dt className="font-semibold text-slate-500">Notes</dt>
                                            <dd className="m-0 mt-1 whitespace-pre-line text-slate-900">
                                                {contact.notes}
                                            </dd>
                                        </div>
                                    )}
                                </dl>

                                <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-[1.55] text-slate-700">
                                    <input
                                        type="checkbox"
                                        checked={agree}
                                        onChange={(e) => setAgree(e.target.checked)}
                                        className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-slate-300 text-[#1d4ed8] focus:ring-[#1d4ed8]"
                                    />
                                    <span>
                                        I confirm these details are correct and agree that WEHLO may
                                        contact me about this quotation.
                                    </span>
                                </label>

                                {error && (
                                    <p
                                        role="alert"
                                        className="m-0 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800"
                                    >
                                        {error}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:px-7">
                                <button
                                    type="button"
                                    onClick={() => setStep("details")}
                                    disabled={sending}
                                    className={SECONDARY_BTN}
                                >
                                    <ArrowLeft className="size-4" aria-hidden="true" />
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSend}
                                    disabled={!agree || sending}
                                    className={PRIMARY_BTN}
                                >
                                    {sending ? (
                                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                                    ) : (
                                        <Check className="size-4" aria-hidden="true" />
                                    )}
                                    {sending ? "Sending" : "Agree and send"}
                                </button>
                            </div>
                        </div>
                    )}

                    {step === "sent" && (
                        <div className="grid justify-items-center gap-4 px-5 py-10 text-center sm:px-7">
                            <CheckCircle2 className="size-12 text-[#479295]" aria-hidden="true" />
                            <p className="m-0 max-w-[420px] text-pretty text-[15px] leading-[1.65] text-slate-700">
                                Thank you. Your quotation request is with the WEHLO team, and we'll
                                reply to the email you provided.
                            </p>
                            <Dialog.Close className={PRIMARY_BTN}>Done</Dialog.Close>
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

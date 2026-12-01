import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Head } from "@inertiajs/react";
import dayjs from "dayjs";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Button } from "@/components/ui/button";
import { useDeleteModal } from "@/components/Admin/useDeleteModal";

const formatDate = (date) => dayjs(date).format("MM-D-YYYY h:mm A");

const totalUnits = (items = []) =>
    items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

const EMAIL_STATUS = {
    sent: { label: "Emailed", className: "bg-green-100 text-green-800" },
    failed: { label: "Email failed", className: "bg-red-100 text-red-800" },
    pending: { label: "Pending", className: "bg-gray-100 text-gray-700" },
};

function StatusBadge({ status }) {
    const s = EMAIL_STATUS[status] ?? EMAIL_STATUS.pending;
    return (
        <span
            className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${s.className}`}
        >
            {s.label}
        </span>
    );
}

function ItemsList({ items = [] }) {
    return (
        <ul className="space-y-0.5">
            {items.map((item, i) => (
                <li key={i}>
                    {item.name} <strong>× {item.quantity}</strong>
                </li>
            ))}
        </ul>
    );
}

function Details({ request }) {
    const rows = [
        ["Position", request.position],
        ["Phone", request.phone],
        ["Project location", request.location],
        ["Procurement / funding", request.procurement],
        ["Notes", request.notes],
    ];
    return (
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {rows.map(([label, value]) => (
                <div key={label} className={label === "Notes" ? "sm:col-span-2" : ""}>
                    <dt className="text-xs font-semibold uppercase text-gray-500">{label}</dt>
                    <dd className="whitespace-pre-line text-gray-800">{value || "Not specified"}</dd>
                </div>
            ))}
        </dl>
    );
}

const QuotationRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [expandedId, setExpandedId] = useState(null);

    const fetchData = async () => {
        try {
            const response = await axios.get(route("quotation-requests.data"));
            setRequests(response.data.data);
        } catch (error) {
            console.error("Error fetching quotation requests:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const id = setInterval(fetchData, 30000);
        return () => clearInterval(id);
    }, []);

    const filteredItems = useMemo(() => {
        const q = searchQuery.toLowerCase();
        if (!q) return requests;
        return requests.filter((r) =>
            [
                r.name,
                r.email,
                r.organization,
                r.position,
                r.phone,
                r.location,
                r.procurement,
                r.notes,
                ...(r.items || []).map((i) => i.name),
            ]
                .filter(Boolean)
                .some((v) => v.toLowerCase().includes(q))
        );
    }, [requests, searchQuery]);

    const totalPages = Math.ceil(filteredItems.length / perPage);
    const paginatedItems = filteredItems.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

    const deleteItem = (id) => {
        useDeleteModal(id, "quotation-requests.destroy", () => {
            setRequests((prev) => prev.filter((item) => item.id !== id));
        });
    };

    const toggle = (id) => setExpandedId((cur) => (cur === id ? null : id));

    return (
        <AuthenticatedLayout>
            <Head title="Quotation Requests" />
            <div className="px-4 py-12">
                <div className="w-full mx-auto md:max-w-2xl lg:max-w-7xl">
                    <div className="overflow-auto bg-white shadow-sm sm:rounded-lg">
                        <div className="p-4 space-y-2 bg-white rounded-lg shadow-lg">
                            <h2 className="text-xl font-semibold text-gray-800 md:text-2xl">
                                Quotation Requests
                            </h2>
                            <p className="mb-4 text-sm text-gray-500">
                                Submitted from the Request a Quotation pop-up on the weather
                                stations page. Every request is saved here, even if the email
                                to the team failed.
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    placeholder="Search name, organization, email..."
                                    className="w-full max-w-xs px-3 py-2 border rounded md:max-w-sm"
                                />
                                <div className="flex items-center">
                                    <label htmlFor="entries" className="mr-2 text-sm md:text-base">
                                        Show:
                                    </label>
                                    <select
                                        id="entries"
                                        value={perPage}
                                        onChange={(e) => {
                                            setPerPage(Number(e.target.value));
                                            setCurrentPage(1);
                                        }}
                                        className="w-16 px-2 py-2 text-sm border rounded md:w-20"
                                    >
                                        {[5, 10, 20, 50].map((num) => (
                                            <option key={num} value={num}>
                                                {num}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {loading ? (
                                <div className="p-3 text-center">Loading...</div>
                            ) : filteredItems.length === 0 ? (
                                <div className="p-6 text-center text-gray-500">
                                    {requests.length === 0
                                        ? "No quotation requests yet."
                                        : "No requests match your search."}
                                </div>
                            ) : (
                                <>
                                    {/* Desktop */}
                                    <div className="hidden md:block w-full overflow-auto">
                                        <table className="w-full min-w-[900px]">
                                            <thead>
                                                <tr className="text-xs font-semibold text-white uppercase md:text-sm">
                                                    <th className="px-4 py-2 text-left bg-black rounded-l-full">Date</th>
                                                    <th className="py-2 text-left bg-black">Name</th>
                                                    <th className="py-2 text-left bg-black">Organization</th>
                                                    <th className="py-2 text-left bg-black">Email</th>
                                                    <th className="py-2 text-left bg-black">Stations</th>
                                                    <th className="py-2 text-left bg-black">Email status</th>
                                                    <th className="px-4 py-2 text-right bg-black rounded-r-full">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-xs text-gray-700 md:text-sm">
                                                {paginatedItems.map((r) => (
                                                    <React.Fragment key={r.id}>
                                                        <tr className="align-top border-b border-gray-200">
                                                            <td className="px-4 py-3 whitespace-nowrap">{formatDate(r.created_at)}</td>
                                                            <td className="py-3 pr-3">{r.name}</td>
                                                            <td className="py-3 pr-3">{r.organization}</td>
                                                            <td className="py-3 pr-3">
                                                                <a href={`mailto:${r.email}`} className="text-blue-600 hover:underline">
                                                                    {r.email}
                                                                </a>
                                                            </td>
                                                            <td className="py-3 pr-3">
                                                                <ItemsList items={r.items} />
                                                                <span className="text-xs text-gray-500">
                                                                    {totalUnits(r.items)} unit(s) total
                                                                </span>
                                                            </td>
                                                            <td className="py-3 pr-3">
                                                                <StatusBadge status={r.email_status} />
                                                            </td>
                                                            <td className="px-4 py-3 text-right whitespace-nowrap">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => toggle(r.id)}
                                                                    aria-expanded={expandedId === r.id}
                                                                    className="mr-2 px-2 py-1 text-xs border rounded hover:bg-gray-50 md:text-sm"
                                                                >
                                                                    {expandedId === r.id ? "Hide" : "Details"}
                                                                </button>
                                                                <Button
                                                                    onClick={() => deleteItem(r.id)}
                                                                    className="px-2 py-1 text-xs text-white bg-red-500 rounded md:text-sm"
                                                                >
                                                                    Delete
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                        {expandedId === r.id && (
                                                            <tr className="border-b border-gray-200 bg-gray-50">
                                                                <td colSpan={7} className="px-4 py-4">
                                                                    <Details request={r} />
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </React.Fragment>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Mobile */}
                                    <div className="grid grid-cols-1 gap-3 md:hidden">
                                        {paginatedItems.map((r) => (
                                            <div key={r.id} className="p-3 space-y-2 border border-gray-300 rounded-lg shadow-sm">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <p className="font-semibold">{r.name}</p>
                                                        <p className="text-sm text-gray-600">{r.organization}</p>
                                                    </div>
                                                    <StatusBadge status={r.email_status} />
                                                </div>
                                                <p className="text-sm">
                                                    <a href={`mailto:${r.email}`} className="text-blue-600">{r.email}</a>
                                                </p>
                                                <div className="text-sm"><ItemsList items={r.items} /></div>
                                                <p className="text-xs text-gray-500">{formatDate(r.created_at)}</p>
                                                {expandedId === r.id && (
                                                    <div className="pt-2 border-t"><Details request={r} /></div>
                                                )}
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => toggle(r.id)}
                                                        aria-expanded={expandedId === r.id}
                                                        className="px-2 py-1 text-xs border rounded"
                                                    >
                                                        {expandedId === r.id ? "Hide details" : "Details"}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteItem(r.id)}
                                                        className="px-2 py-1 text-xs text-white bg-red-500 rounded"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {totalPages > 1 && (
                                <div className="flex flex-wrap justify-center gap-2 mt-4">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`px-3 py-1 text-sm border rounded ${
                                                currentPage === page ? "bg-blue-500 text-white" : "bg-gray-200"
                                            }`}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default QuotationRequests;

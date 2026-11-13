import MainLayout from "@/Layouts/MainLayout";
import SeoHead from "@/components/SeoHead";
import { useHighlightQuery } from "@/hooks/useHighlightQuery";
import { Link } from "@inertiajs/react";

function ImagePlaceholder({ className = "aspect-[16/10]" }) {
    return (
        <div
            className={`flex items-center justify-center w-full border-2 border-dashed rounded-2xl border-slate-300 bg-slate-100 text-slate-500 text-sm font-medium ${className}`}
        >
            Image Here
        </div>
    );
}

export default function WeatherStations() {
    useHighlightQuery();

    return (
        <MainLayout>
            <SeoHead />
            <div className="container max-w-screen-xl px-4 py-10 mx-auto space-y-12">
                {/* Hero Scaffold */}
                <section className="grid items-center gap-8 md:grid-cols-2">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
                            Automated Weather Stations (AWS)
                        </h1>
                        <p className="text-base text-slate-600">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur doloribus, recusandae tempore non quibusdam exercitationem debitis dolores ducimus nesciunt, velit consequuntur dolore beatae hic dolorem labore ipsum qui quo nihil.
                        </p>
                        <div className="pt-2">
                            <Link
                                href="/contact_us"
                                className="inline-block px-6 py-3 text-sm font-semibold text-white transition bg-blue-700 rounded-lg hover:bg-blue-800"
                            >
                                Request a Demo
                            </Link>
                        </div>
                    </div>
                    <ImagePlaceholder />
                </section>
            </div>
        </MainLayout>
    );
}

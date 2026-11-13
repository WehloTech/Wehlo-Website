import { Head, usePage } from "@inertiajs/react";

export default function SeoHead(overrides = {}) {
    const { meta: sharedMeta = {} } = usePage().props;
    const meta = { ...sharedMeta, ...overrides };

    return (
        <Head title={meta.title}>
            <meta head-key="description" name="description" content={meta.description} />
            <meta head-key="robots" name="robots" content={meta.robots} />
            <link head-key="canonical" rel="canonical" href={meta.canonical} />

            <meta head-key="og:title" property="og:title" content={meta.title} />
            <meta head-key="og:description" property="og:description" content={meta.description} />
            <meta head-key="og:url" property="og:url" content={meta.canonical} />
            <meta head-key="og:type" property="og:type" content={meta.og_type} />
            <meta head-key="og:image" property="og:image" content={meta.og_image} />
            <meta head-key="og:image:alt" property="og:image:alt" content={meta.og_image_alt} />

            <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
            <meta head-key="twitter:title" name="twitter:title" content={meta.title} />
            <meta head-key="twitter:description" name="twitter:description" content={meta.description} />
            <meta head-key="twitter:image" name="twitter:image" content={meta.og_image} />
            <meta head-key="twitter:image:alt" name="twitter:image:alt" content={meta.og_image_alt} />
            {meta.structured_data && (
                <script
                    head-key="structured-data"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(meta.structured_data).replace(
                            /</g,
                            "\\u003c"
                        ),
                    }}
                />
            )}
        </Head>
    );
}

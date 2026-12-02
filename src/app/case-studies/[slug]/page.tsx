import React from "react";
import { caseStudiesData } from "@/data/case-studies";
import CaseStudyClient from "./CaseStudyClient";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = new Set<string>();
    Object.values(caseStudiesData).forEach(studies => {
        studies.forEach(study => slugs.add(study.slug));
    });
    return Array.from(slugs).map((slug) => ({
        slug,
    }));
}

export default async function CaseStudyPage({ params }: PageProps) {
    const { slug } = await params;

    return <CaseStudyClient slug={slug} />;
}

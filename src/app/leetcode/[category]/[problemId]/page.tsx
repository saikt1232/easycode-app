import ProblemPageClient from "./ProblemPageClient";

interface ProblemPageProps {
  params: Promise<{ category: string; problemId: string }>;
}

export default async function ProblemPage({ params }: ProblemPageProps) {
  const { category, problemId } = await params;
  return <ProblemPageClient category={category} problemId={problemId} />;
}
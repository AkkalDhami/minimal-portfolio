import { ModuleSection } from "@/types/app.types";
import { getModule } from "@/lib/docs-data";
import { NetworkingCard } from "@/components/networking/networking-card";

export function DocsTopics({
  type,
  path
}: {
  type: ModuleSection;
  path?: string;
}) {
  const docsModule = getModule(type, path);

  if (!docsModule) return null;

  const topics = [...docsModule.topics].sort((a, b) => a.order - b.order);

  return (
    <div className="not-typeset divide-edge mt-6 grid w-full divide-y">
      {topics.map(topic => (
        <NetworkingCard
          moduleOrder={docsModule.order}
          key={topic.slug}
          data={topic}
          docs={docsModule.docs}
          className="border-x first:border-t last:border-b"
        />
      ))}
    </div>
  );
}

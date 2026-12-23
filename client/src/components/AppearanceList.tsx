import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

export interface MediaAppearance {
  title: string;
  outlet: string;
  date: string;
  description?: string;
  url?: string;
  language?: string;
  linkLabel?: string;
}

export default function AppearanceList({ items, linkLabel }: { items: MediaAppearance[]; linkLabel: string }) {
  return (
    <div className="space-y-6">
      {items.map((item, index) => (
        <motion.div
          key={`${index}-${item.title}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <div className="flex items-center gap-2 flex-wrap text-gray-500">
                    <span>{item.outlet}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                    {item.language && (
                      <>
                        <span>•</span>
                        <span>{item.language}</span>
                      </>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-gray-600">{item.description}</p>
                  )}
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline whitespace-nowrap"
                  >
                    <span className="text-sm">{item.linkLabel ?? linkLabel}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

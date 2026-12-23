import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface PublicationCardProps {
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  scopusRank?: string;
  badges?: string[];
  description?: string;
  editors?: string;
  pages?: string;
  links?: { label: string; url: string }[];
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatAuthors(authors: string) {
  // Highlight the site owner's name ("de-Lima-Santos, M.F." or "de-Lima-Santos, M.-F.")
  return escapeHtml(authors).replace(
    /de-Lima-Santos, M\.-?F\.?/g,
    (match) => `<span class="font-bold">${match}</span>`
  );
}

export default function PublicationCard({
  title,
  authors,
  journal,
  year,
  doi,
  scopusRank,
  badges,
  description,
  editors,
  pages,
  links,
}: PublicationCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className="font-medium text-lg leading-tight">{title}</h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-gray-600">{journal}</span>
              <span className="text-gray-500">• {year}</span>
              {pages && <span className="text-gray-500">• pp. {pages}</span>}
            </div>
            {(scopusRank || (badges && badges.length > 0)) && (
              <div className="flex gap-2 flex-wrap">
                {scopusRank && <Badge variant="secondary">{scopusRank}</Badge>}
                {badges?.map((badge) => (
                  <Badge key={badge} variant="secondary">{badge}</Badge>
                ))}
              </div>
            )}
            <p 
              className="text-sm text-gray-500"
              dangerouslySetInnerHTML={{ __html: formatAuthors(authors) }}
            />
            {editors && (
              <p className="text-sm text-gray-500">
                In {editors} (Eds.)
              </p>
            )}
            {description && (
              <p className="text-sm text-gray-600 mt-2">{description}</p>
            )}
            {links && links.length > 0 && (
              <div className="flex gap-4 flex-wrap text-sm">
                {links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          {doi && (
          <a
            href={doi}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-primary hover:underline whitespace-nowrap"
          >
            <span className="text-sm">View Publication</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
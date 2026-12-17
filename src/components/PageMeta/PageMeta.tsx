import { env } from "@/config/env";

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
}

export function PageMeta({ title, description, path }: PageMetaProps) {
  const url = `${env.siteUrl}${path}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </>
  );
}

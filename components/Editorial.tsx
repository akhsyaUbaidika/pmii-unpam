import Link from "next/link";
import Image from "next/image";
import type { getArticles, getDocs } from "@/lib/content";

type Articles = Awaited<ReturnType<typeof getArticles>>;
type Docs = Awaited<ReturnType<typeof getDocs>>;

export function Arrow({ back = false }: { back?: boolean }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d={back ? "M22 12H3m8-8-8 8 8 8" : "M2 12h19m-8-8 8 8-8 8"}/>
  </svg>;
}

export function Section({ title, href, link }: {title: string; href: string; link: string}) {
  return <div className="sectionHead">
    <h2>{title}</h2><Link className="textLink" href={href}>{link}<Arrow/></Link>
  </div>;
}

export function PageTitle({ label, title }: {label: string; title: string}) {
  return <div className="pageTitle"><p className="kicker">{label}</p><h1>{title}</h1></div>;
}

export function Photo({ src, alt = "", lead = false, full = false }: {
  src: string; alt?: string; lead?: boolean; full?: boolean;
}) {
  if (!src) return null;
  return <div className={full ? "fullPhoto" : "photo"}>
    <Image src={src} alt={alt} width={1200} height={750} preload={lead}
      sizes={full ? "(max-width: 1120px) 90vw, 1040px" : "(max-width: 900px) 90vw, (max-width: 1300px) 48vw, 620px"}/>
  </div>;
}

function Story({ article, lead, home }: {article: Articles[number]; lead?: boolean; home: boolean}) {
  const Heading = home ? "h3" : "h2";
  return <Link className={lead ? "story lead" : "story"} href={"/artikel/" + encodeURIComponent(article.slug)}>
    <Photo src={article.image} lead={lead && !home}/>
    <div>
      <p className="category">{article.category}</p>
      <Heading>{article.title}</Heading>
      {article.excerpt && <p className="summary">{article.excerpt}</p>}
    </div>
  </Link>;
}

export function Stories({ articles, home = false }: {articles: Articles; home?: boolean}) {
  if (!articles.length) return <p className="notice">Belum ada artikel.</p>;
  return <div className={home ? "stories highlights" : "stories archive"}>
    <Story article={articles[0]} lead home={home}/>
    {articles.length > 1 && <div className="newsList">{articles.slice(1).map(article =>
      <Story key={article.id} article={article} home={home}/>)}</div>}
  </div>;
}

export function Albums({ docs, home = false }: {docs: Docs; home?: boolean}) {
  const Heading = home ? "h3" : "h2";
  if (!docs.length) return <p className="notice">Belum ada dokumentasi.</p>;
  return <div className="albums">{docs.map((doc,index) =>
    <Link key={doc.id} href={"/dokumentasi/" + encodeURIComponent(doc.slug)}>
      <Photo src={doc.coverImage} lead={!home && index === 0}/>
      <Heading>{doc.title}</Heading>
      {doc.excerpt && doc.excerpt.toLowerCase().replace(/\s+/g, " ") !== doc.title.toLowerCase() && <p className="summary">{doc.excerpt}</p>}
    </Link>)}</div>;
}

export function ReadingText({ content }: {content: string}) {
  return <div className="reading">{content.split(/(\r?\n(?:[ \t]*\r?\n)+)/).map((part,i) =>
    i % 2 ? part : <p key={i}>{part}</p>)}</div>;
}

import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import entries from "../../data/wordpress-content.json";
import publicationsData from "../../data/publications.json";
import externalLinkAudit from "../../data/migration-audit/wordpress-external-links-2026-07-10.json";
import { SiteFrame } from "../components/SiteFrame";
import { ResearchTopicCloud } from "../components/ResearchTopicCloud";
import {
  alumniPeople,
  battleOfBigBang,
  currentPeople,
  externalProfiles,
  recentMediaCoverage,
  recentTalks,
  researchFeatures,
  talksArchiveUrl,
} from "../site-content";
import { writingPosts } from "../writing-posts";

type Entry = (typeof entries)[number] | (typeof writingPosts)[number];
const allEntries: Entry[] = [...writingPosts, ...entries];

const legacyLinkReplacements: Record<string, string> = {
  "http://arxiv.org/find/grp_physics/1/au:+afshordi/0/1/0/all/0/1": "https://arxiv.org/search/?searchtype=author&query=Afshordi%2C+N&order=-announced_date_first&size=200&abstracts=show",
  "http://scholar.google.ca/citations?user=klM7VSMAAAAJ&hl=en": "https://scholar.google.ca/citations?user=xWZGFlEAAAAJ&hl=en",
  "http://cfa-www.harvard.edu/itc/": "https://itc.cfa.harvard.edu/",
  "http://pitp.ca/news/perimeter-mourns-passing-brilliant-rising-star-cosmology": "https://perimeterinstitute.ca/news/perimeter-mourns-passing-chiamaka-okoli-brilliant-rising-star-cosmology",
  "http://www.perimeterinstitute.ca/personal/nafshordi/thesis_niayesh.pdf": "/downloads/niayesh-afshordi-phd-thesis.pdf",
  "https://uwaterloo.ca/astrophysics-and-gravitation/": "https://uwaterloo.ca/physics-astronomy/areas-research/astrophysics-gravitation",
  "http://www.perimeterinstitute.ca/en/Scientific/Courses/Astrophysics_and_Cosmology_through_Problems/": "/welcome/my-courses/",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Courses_files/P275s11intro.pdf": "/downloads/phys-275-introduction.pdf",
  "https://www.facebook.com/sabine.hossenfelder/posts/10156438692514574?comment_id=10156439172764574&reply_comment_id=10156442581219574&notif_id=1522146692570693&notif_t=mentions_comment&ref=notif": "https://www.facebook.com/sabine.hossenfelder/posts/10156438692514574",
  "https://docs.google.com/presentation/d/1-wNBc9WpeFADkgKljJkaoX3IIfWKvcVfab8HCM7bqlw/edit?usp=sharing": talksArchiveUrl,
  "https://docs.google.com/presentation/d/1GLEKB6fczg8UxNF_K7awwnw29sxq6m5lCmQCsuLItCs/edit?usp=sharing": talksArchiveUrl,
  "https://docs.google.com/presentation/d/1a7dX063-_n0-W3wWwfNJKxatFguWMIshzfzKiPgWihM/edit?usp=sharing": talksArchiveUrl,
  "http://discovermagazine.com/2019/may/what-can-gravitational-waves-tell-us": "https://web.archive.org/web/20240000000000/http://discovermagazine.com/2019/may/what-can-gravitational-waves-tell-us",
  "http://pitp.ca/node/97746": "https://perimeterinstitute.ca/news/cosmology-prizes-challenging-research",
  "http://proofwaterloo.com/equation-series-niayesh-afshordi/": "https://proofwaterloo.com/blog/equation-series-niayesh-afshordi/",
  "http://www.wired.co.uk/article/putting-einstein-theory-relativity-test": "https://www.wired.com/story/putting-einstein-theory-relativity-test/",
  "https://uwaterloo.ca/science/news/did-light-break-its-own-speed-limit": "https://web.archive.org/web/20210615101300/https://uwaterloo.ca/science/news/did-light-break-its-own-speed-limit",
  "https://uwaterloo.ca/science/news/waterloo-astrophysicists-win-third-buchalter-cosmology-prize?hootPostID=df3a4ffde71628ba7ffef161c06679df": "https://perimeterinstitute.ca/news/cosmology-prizes-challenging-research",
};

for (const url of [
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/22EF5473-428E-4A9B-B9C0-7B7EF8A30867.zip",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/BH_shape_dynamics.pdf",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/DM%20hierarchy_PI_Sep_11.pptx",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/DM%20hierarchy_PI_Sep_11_1.pptx",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/Einstein_CITA_Sep_2011.key",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/Einstein_KICP_Oct_2011.key",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/aether_APC_June_2011.key",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/missing_shanghai_2013.pdf",
  "http://www.perimeterinstitute.ca/personal/nafshordi/My_Home_Page/Talks_files/white_hole.key",
]) legacyLinkReplacements[url] = talksArchiveUrl;

const confirmedDeadLinks = externalLinkAudit.links.filter((link) => link.state === "dead").map((link) => link.url);

function encodedUrlVariants(url: string) {
  return [...new Set([url, url.replaceAll("&", "&amp;")])];
}

function repairLegacyLinks(html: string) {
  let repaired = html;
  for (const [oldUrl, newUrl] of Object.entries(legacyLinkReplacements)) {
    for (const variant of encodedUrlVariants(oldUrl)) repaired = repaired.replaceAll(variant, newUrl);
  }
  for (const oldUrl of confirmedDeadLinks) {
    if (oldUrl in legacyLinkReplacements) continue;
    for (const variant of encodedUrlVariants(oldUrl)) {
      repaired = repaired
        .replaceAll(`href="${variant}"`, `data-archived-url="${variant}" title="Archived link: the original destination is no longer available"`)
        .replaceAll(`href='${variant}'`, `data-archived-url='${variant}' title='Archived link: the original destination is no longer available'`);
    }
  }
  return repaired;
}

function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return <section className="page-hero"><h1>{title}</h1>{children}</section>;
}

function youtubeEmbedUrl(rawUrl: string) {
  try {
    const url = new URL(rawUrl.replaceAll("&amp;", "&"));
    const id = url.hostname.endsWith("youtu.be")
      ? url.pathname.slice(1)
      : url.searchParams.get("v");
    return id && /^[A-Za-z0-9_-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

function repairWordPressEmbeds(html: string) {
  return html.replace(
    /<figure class="wp-block-embed[^>]*wp-block-embed-youtube[^>]*>[\s\S]*?<div class="wp-block-embed__wrapper">\s*([^<\s]+)[\s\S]*?<\/div>([\s\S]*?)<\/figure>/gi,
    (full, rawUrl: string, afterWrapper: string) => {
      const src = youtubeEmbedUrl(rawUrl);
      if (!src) return full;
      const caption = afterWrapper.match(/<figcaption[\s\S]*?<\/figcaption>/i)?.[0] ?? "";
      return `<figure class="legacy-video"><iframe src="${src}" title="Embedded YouTube video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>${caption}</figure>`;
    },
  );
}

function Content({ html }: { html: string }) {
  const safeHtml = repairWordPressEmbeds(html
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, "")
    .replaceAll("/media/2015/07/untitled.jpeg", "/media/2015/07/untitled-e1522977273857.jpeg")
    .replaceAll("/media/2018/07/img_3950.jpg", "/media/2018/07/img_3950-e1531213584786.jpg")
    .replaceAll("https://k9f7a9j9.rocketcdn.me/wp-content/uploads/2022/01/Two_merging_black_holes.png", "/media/2017/01/mergingblackholes_v2-1.jpg")
    .replaceAll("https://images.ctfassets.net/cnu0m8re1exe/6HUsrqzZmdpXeKRIFIujBw/d4934c52b35c39602a9a9ab08335bb8a/Black_Hole_Diagram_-_Mackey_Discover.png", "/media/2017/01/ligo20160211d-1200x675.jpg")
    .replaceAll("https://d2r55xnwy6nx47.cloudfront.net/uploads/2018/03/BlackHoleEchoes_2880x1620.jpg", "/media/2018/03/blackholeechoes_2880x1620-2880x1620.jpg")
    .replace(/https:\/\/scontent\.fyto1-1\.fna\.fbcdn\.net\/v\/t31\.0-8\/25542583_1997251716968158_493117777181464894_o\.jpg\?[^"\s<]+/g, "/media/2019/06/img-7944.jpg")
    .replace(/<figure class="wp-block-image aligncenter is-resized"><a href="http:\/\/backreaction\.blogspot\.ca\/2016\/02\/much-ado-around-nothing-cosmological\.html\?spref=tw"><img src="http:\/\/fias\.uni-frankfurt\.de\/~hossi\/Bilder\/BR\/lambda_large\.jpg" alt="" style="width:309px;height:307px" \/><\/a><\/figure>/, '<p class="archived-figure-note">The original illustration for this 2016 clipping is no longer supplied by its host; the article link above is retained.</p>')
    .replaceAll("/welcome/covid/", "/covid/")
    .replaceAll("/welcome/my-group/photo-2/", "/group#jahed-abedi")
    .replaceAll("/welcome/my-group/unnamed/", "/group#hannah-dykaar"));
  return <div className="content-page" dangerouslySetInnerHTML={{ __html: repairLegacyLinks(safeHtml) }} />;
}

function prepareTalkArchive(html: string) {
  let prepared = html
    .replace(/<p>A selected list of my talks can be found in my[\s\S]*?<\/p>/i, "")
    .replace(/<p class="paragraph_style">I \(intend to\) keep an up-to-date archive[\s\S]*?<\/p>/i, "")
    .replace(/Here are some of the&nbsp;recent talks:/i, "<h2>Earlier talks and seminars</h2>")
    .replaceAll('<ul class="wp-block-list">', '<ul class="talk-archive-list">')
    .replaceAll("<li>", '<li class="talk-archive-entry">');
  prepared = prepared.replace(
    /<figure class="wp-block-embed[^>]*wp-block-embed-youtube[^>]*>[\s\S]*?<div class="wp-block-embed__wrapper">\s*([^<\s]+)[\s\S]*?<\/div>[\s\S]*?<\/figure>/gi,
    (full, rawUrl: string) => {
      const normalized = rawUrl.replaceAll("&amp;", "&");
      try {
        const url = new URL(normalized);
        const id = url.hostname.endsWith("youtu.be") ? url.pathname.slice(1) : url.searchParams.get("v");
        if (!id || !/^[A-Za-z0-9_-]{6,}$/.test(id)) return full;
        const watchUrl = `https://www.youtube.com/watch?v=${id}`;
        return `<figure class="talk-video-card"><a href="${watchUrl}" target="_blank" rel="noreferrer"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="YouTube recording thumbnail" loading="lazy" decoding="async" /></a><figcaption><a href="${watchUrl}" target="_blank" rel="noreferrer">Watch the YouTube recording ↗</a></figcaption></figure>`;
      } catch {
        return full;
      }
    },
  );
  return prepared;
}

function prepareNewsArchive(html: string) {
  let prepared = html
    .replace(/<p>Here you can find:[\s\S]*?<\/p>/i, "")
    .replace(/<p>And some news clippings:<\/p>/i, "<h2 class=\"news-archive-heading\">Historical coverage</h2>")
    .replaceAll('<h2 class="wp-block-heading">', '<h2 class="news-archive-year">')
    .replaceAll('<h2 id="2022" class="wp-block-heading">', '<h2 class="news-archive-year">2022</h2>')
    .replaceAll('<ul class="wp-block-list">', '<ul class="news-archive-list">')
    .replaceAll("<li>", '<li class="news-archive-entry">')
    .replace(/<figure class="wp-block-image([^>]*)>/gi, '<figure class="news-image-card$1>');
  prepared = prepared.replace(
    /<figure class="wp-block-embed[^>]*wp-block-embed-youtube[^>]*>[\s\S]*?<div class="wp-block-embed__wrapper">\s*([^<\s]+)[\s\S]*?<\/div>[\s\S]*?<\/figure>/gi,
    (full, rawUrl: string) => {
      const normalized = rawUrl.replaceAll("&amp;", "&");
      try {
        const url = new URL(normalized);
        const id = url.hostname.endsWith("youtu.be") ? url.pathname.slice(1) : url.searchParams.get("v");
        if (!id || !/^[A-Za-z0-9_-]{6,}$/.test(id)) return full;
        const watchUrl = `https://www.youtube.com/watch?v=${id}`;
        return `<figure class="news-video-card"><a href="${watchUrl}" target="_blank" rel="noreferrer"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="YouTube recording thumbnail" loading="lazy" decoding="async" /></a><figcaption><a href="${watchUrl}" target="_blank" rel="noreferrer">Watch the recording on YouTube ↗</a></figcaption></figure>`;
      } catch {
        return full;
      }
    },
  );
  prepared = prepared.replace(
    /(<ul class="news-archive-list">[\s\S]*?<\/ul>)\s*(<figure class="(?:news-image-card|news-video-card)[^>]*>[\s\S]*?<\/figure>)/gi,
    '<article class="news-archive-card">$1$2</article>',
  );
  return prepared;
}

function ResearchPage() {
  return <>
    <PageHero title="Research"><p>Observational routes into the puzzles of gravity, cosmology, and the quantum universe.</p></PageHero>
    <div className="content-page">
      <ResearchTopicCloud topics={researchFeatures.map(({ id, title }) => ({ id, title }))} />
      <a className="dashboard-card" href="https://nafshordi.github.io/aps-dashboard/" target="_blank" rel="noreferrer">
        <span className="dashboard-thumb" aria-hidden="true"><span className="dashboard-thumb-title">BIG MYSTERIES</span><span className="dashboard-thumb-chart dashboard-thumb-chart-one"><i /><i /><i /><i /></span><span className="dashboard-thumb-chart dashboard-thumb-chart-two"><i /><i /><i /></span><span className="dashboard-thumb-axis" /></span>
        <span className="dashboard-card-copy"><strong>Explore the Big Mysteries dashboard</strong><span>Interactive survey explorer ↗</span></span>
      </a>
      <p className="notice">Updated in October 2026 from current research profiles and the recent publication record. The figures are selected illustrations from the preserved research archive.</p>
      <h2>Research directions</h2>
      <p>I work on astrophysics, cosmology, and the physics of gravity, with a particular interest in observational hints that can address fundamental questions.</p>
      <div className="research-feature-grid">
        {researchFeatures.map((feature) => <article className="research-feature" id={feature.id} key={feature.title}>
          <figure><img src={feature.image} alt={feature.alt} loading="lazy" decoding="async" /><figcaption>{feature.caption}</figcaption></figure>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
          <h4>Selected papers</h4>
          <ul className="research-paper-list">{feature.papers.map((paper) => <li key={paper.href}><span>{paper.year}</span><a href={paper.href} target="_blank" rel="noreferrer">{paper.title} ↗</a></li>)}</ul>
          <Link className="research-archive-link" href={feature.archiveHref}>{feature.archiveLabel ?? "Preserved background & earlier work →"}</Link>
        </article>)}
      </div>
      <Link className="button" href="/welcome/research/">Explore the preserved research archive</Link>
    </div>
  </>;
}

function PersonCard({ person }: { person: (typeof currentPeople)[number] }) {
  const initials = person.name.split(" ").map((part) => part[0]).join("");
  const id = person.name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return <article className="person-card" id={id}>
    {person.image ? <img src={person.image} alt={person.name} loading="lazy" decoding="async" /> : <div className="person-placeholder" aria-label={`${person.name}: photo pending verification`}>{initials}</div>}
    <div className="person-card-copy">
      <p className="eyebrow">{person.role}</p>
      <h3>{person.profileHref ? <a href={person.profileHref} target="_blank" rel="noreferrer">{person.name} ↗</a> : person.name}</h3>
      {person.secondaryProfileHref ? <p className="person-profile-link"><a href={person.secondaryProfileHref} target="_blank" rel="noreferrer">{person.secondaryProfileLabel ?? "More profile"} ↗</a></p> : null}
      <p><strong>{person.years}</strong></p>
      <p>{person.research}</p>
      <p className="person-destination">{person.destination}</p>
    </div>
  </article>;
}

function PeoplePage() {
  return <>
    <PageHero title="People"><p>Students, postdoctoral researchers, collaborators, and alumni who have shaped the work of the group.</p></PageHero>
    <div className="content-page">
      <h2>Current members</h2>
      <div className="people-grid">{currentPeople.map((person) => <PersonCard key={person.name} person={person} />)}</div>
      <p className="notice">Personnel updates added in October 2026. Some external profiles do not expose stable portrait files; those entries use initials until a preferred portrait is supplied. New members, departures, projects, and destinations will be reconfirmed in the monthly group update.</p>
      <h2>Former group members</h2>
      <div className="people-grid">{alumniPeople.map((person) => <PersonCard key={person.name} person={person} />)}</div>
      <p className="notice">These cards combine the original historical roster with completed and withdrawn student/postdoctoral records from the long CV. Current and in-progress people remain in the current-members section. Please send corrections or updated photographs; uncertain details are labelled rather than guessed.</p>
    </div>
  </>;
}

function PublicationsPage() {
  const groups = publicationsData.publications.reduce<Record<string, (typeof publicationsData.publications)[number][]>>((all, publication) => {
    (all[String(publication.year)] ??= []).push(publication);
    return all;
  }, {});
  return <>
    <PageHero title="Papers"><p>Publications, preprints, and research records.</p></PageHero>
    <div className="content-page">
      <p className="notice">Refreshed {publicationsData.generated_at}.</p>
      <div className="profile-links">{externalProfiles.map((profile) => <a href={profile.href} key={profile.label} target="_blank" rel="noreferrer">{profile.label} ↗</a>)}</div>
      <h2>Complete publication record</h2>
      <div className="publication-years">{Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a)).map(([year, publications]) => <details key={year} open={Number(year) >= 2025}>
        <summary>{year} <span>{publications.length} {publications.length === 1 ? "work" : "works"}</span></summary>
        <ol className="publication-list">{publications.map((publication) => {
          const authorLine = publication.authors.length > 10
            ? `${publication.authors.slice(0, 10).join(", ")} + ${publication.authors.length - 10} collaborators`
            : publication.authors.join(", ");
          return <li id={publication.arxiv_id ? `paper-${publication.arxiv_id}` : undefined} key={`${publication.arxiv_id ?? publication.doi ?? publication.title}-${publication.date}`}>
            {publication.url ? <a className="publication-title" href={publication.url} target="_blank" rel="noreferrer">{publication.title} ↗</a> : <strong className="publication-title">{publication.title}</strong>}
            <p>{authorLine}</p>
            <div className="publication-meta"><span>{publication.journal || (publication.status === "forthcoming" ? "Forthcoming" : "Preprint")}</span>{publication.arxiv_url ? <a href={publication.arxiv_url} target="_blank" rel="noreferrer">arXiv</a> : null}{publication.doi_url ? <a href={publication.doi_url} target="_blank" rel="noreferrer">DOI</a> : null}</div>
          </li>;
        })}</ol>
      </details>)}</div>
      <div className="archive-tools"><span>Explore papers by research question and see the original topical notes.</span><Link className="button" href="/research">Research areas</Link><Link className="button button-outline" href="/welcome/research/">Preserved research archive</Link></div>
    </div>
  </>;
}

function TalksPage() {
  const legacy = entries.find((entry) => entry.path === "/welcome/my-talks/");
  return <>
    <PageHero title="Talks & outreach"><p>Lectures, seminars, interviews, writing, and public conversation about cosmology and fundamental physics.</p></PageHero>
    <div className="content-page">
      <h2>Recent talks</h2>
      <p className="notice">Recent entries link to the relevant event page or presentation deck.</p>
      <ul className="talk-archive-list talk-recent-list">{recentTalks.map((talk) => <li className="talk-archive-entry" key={talk.href}><time>{talk.date}</time><div><a href={talk.href} target="_blank" rel="noreferrer" aria-label={`Open ${talk.linkLabel?.toLowerCase() ?? "PDF deck"} for ${talk.title}`}>{talk.title} ↗</a><p>{talk.venue}</p><span className="talk-file-type">{talk.linkLabel ?? "PDF deck"}</span></div></li>)}</ul>
      <h2 id="historical-talks">Historical talks & recordings</h2>
      <p>The historical archive uses the same record style and retains direct links to slides, recordings, and event pages. YouTube recordings are shown with thumbnails when the original archive supplied them.</p>
    </div>
    {legacy ? <div className="talks-legacy"><Content html={prepareTalkArchive(legacy.html)} /></div> : null}
  </>;
}

function UpdatesPage() {
  const posts = allEntries.filter((entry) => entry.type === "post").sort((a, b) => b.date.localeCompare(a.date));
  return <>
    <PageHero title="Writing & updates"><p>Announcements, essays, public-facing research, and a record of the group&apos;s life.</p></PageHero>
    <div className="content-page">
      <div className="archive-tools">
        <span>Looking for public coverage or an older page?</span>
        <div className="archive-actions"><Link className="button" href="/news">News & media</Link><Link className="button button-outline" href="/archive">Complete archive</Link></div>
      </div>
      <ul className="entry-list">{posts.map((post) => <li key={post.path}><time>{post.date}</time><Link href={post.path}>{post.title}</Link></li>)}</ul>
    </div>
  </>;
}

function BattleOfBigBangPage() {
  return <>
    <PageHero title={battleOfBigBang.title}><p>{battleOfBigBang.subtitle} · {battleOfBigBang.authors}</p></PageHero>
    <div className="book-page content-page">
      <section className="book-intro">
        <img src={battleOfBigBang.cover} alt="Battle of the Big Bang book cover" />
        <div>
          <p className="eyebrow">BOOK &amp; MEDIA</p>
          <h2>{battleOfBigBang.subtitle}</h2>
          <p>{battleOfBigBang.description}</p>
          <div className="profile-links">{battleOfBigBang.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
        </div>
      </section>
      <section aria-labelledby="translation-updates">
        <h2 id="translation-updates">More translations — stay tuned</h2>
        <p>Watch this space for news about {battleOfBigBang.translationUpdates.slice(0, -1).join(", ")}, and {battleOfBigBang.translationUpdates.at(-1)} translations. Publisher and release details will be added as they become available.</p>
      </section>
      <section>
        <h2>Reviews and coverage</h2>
        <ul className="book-link-list">{battleOfBigBang.reviews.map((review) => <li key={review.href}><a href={review.href} target="_blank" rel="noreferrer">{review.label} ↗</a></li>)}</ul>
      </section>
      <section>
        <h2>YouTube talks and interviews</h2>
        <div className="book-video-grid">{battleOfBigBang.interviews.map((interview) => {
          const url = new URL(interview.href);
          const videoId = url.hostname.endsWith("youtu.be") ? url.pathname.slice(1) : (url.searchParams.get("v") ?? "");
          return <a className="book-video-card" href={interview.href} key={interview.href} target="_blank" rel="noreferrer"><img src={interview.thumbnail ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" /><span>{interview.date}</span><strong>{interview.title} ↗</strong></a>;
        })}</div>
      </section>
    </div>
  </>;
}

function NewsPage() {
  const legacy = entries.find((entry) => entry.path === "/welcome/for-public/");
  const coverageByYear = recentMediaCoverage.reduce<Record<string, (typeof recentMediaCoverage)[number][]>>((all, item) => {
    (all[item.year] ??= []).push(item);
    return all;
  }, {});
  return <>
    <PageHero title="News & media"><p>Public talks, interviews, articles, reviews, and media coverage in English and Persian.</p></PageHero>
    <div className="content-page news-intro">
      <p className="notice">Recent coverage and the historical collection use one consistent card style. Article images and YouTube thumbnails open the original source.</p>
      <section className="news-additions" aria-label="Recent news and media coverage">
        <h2>Recent additions</h2>
        {Object.entries(coverageByYear).sort(([a], [b]) => Number(b) - Number(a)).map(([year, items]) => <div key={year}>
          <h3>{year}</h3>
          <ul>{items.map((item) => <li className="news-addition-card" key={item.href}>
            {item.youtubeId ? <a className="news-addition-media" href={item.href} target="_blank" rel="noreferrer"><img src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" /></a> : item.image ? <a className="news-addition-media" href={item.href} target="_blank" rel="noreferrer"><img src={item.image} alt="" loading="lazy" decoding="async" /></a> : null}
            <div><a href={item.href} target="_blank" rel="noreferrer">{item.title} ↗</a><span>{item.detail}</span></div>
          </li>)}</ul>
        </div>)}
      </section>
    </div>
    {legacy ? <div className="news-legacy"><Content html={prepareNewsArchive(legacy.html)} /></div> : null}
  </>;
}

function ArchivePage() {
  const pages = entries.filter((entry) => entry.type === "page").sort((a, b) => a.title.localeCompare(b.title));
  const posts = allEntries.filter((entry) => entry.type === "post").sort((a, b) => b.date.localeCompare(a.date));
  return <>
    <PageHero title="Complete archive"><p>Every page and post imported from the original WordPress website, including research, courses, outreach, COVID material, and group history.</p></PageHero>
    <div className="content-page">
      <p className="notice">Nothing in this index sends you back to WordPress: each item is a local page in the GitHub site. Historical external references are retained on their original pages when the destination is still available.</p>
      <div className="archive-collections">
        <Link href="/welcome/original-home/"><strong>Original homepage</strong><span>Biographical notes and links preserved beneath the new design</span></Link>
        <Link href="/welcome/my-courses/"><strong>Courses</strong><span>Teaching material from the original site</span></Link>
        <Link href="/covid/"><strong>COVID-19 project</strong><span>Models, seminars, publications, media, and team pages</span></Link>
        <Link href="/welcome/echoes-in-southern-ontario/"><strong>Echoes in Southern Ontario</strong><span>Workshop and regional collaboration archive</span></Link>
      </div>
      <h2>Pages & projects</h2>
      <ul className="archive-route-list">{pages.map((entry) => {
        const href = entry.path === "/" ? "/welcome/original-home/" : entry.path;
        return <li key={entry.path}><Link href={href}>{entry.path === "/" ? "Original WordPress homepage" : entry.title}</Link><span>{href}</span></li>;
      })}</ul>
      <h2>Posts</h2>
      <ul className="entry-list">{posts.map((entry) => <li key={entry.path}><time>{entry.date}</time><Link href={entry.path}>{entry.title}</Link></li>)}</ul>
    </div>
  </>;
}

function CvPage() {
  return <>
    <PageHero title="Curriculum vitae"><p>A public, regularly reviewed account of research, appointments, teaching, talks, and service.</p></PageHero>
    <div className="content-page">
      <p className="notice">Updated 30 October 2026. The short CV is a one-page overview; the full academic CV includes the current group, complete scholarly record, supervision history, and presentations. These public PDFs omit private information.</p>
      <div className="cv-downloads">
        <a className="button" href="/downloads/niayesh-afshordi-cv.pdf" target="_blank" rel="noreferrer">Open CV <span>Short public CV · PDF</span></a>
        <a className="button button-outline" href="/downloads/niayesh-afshordi-academic-cv.pdf" target="_blank" rel="noreferrer">Open full CV <span>Long academic CV · PDF</span></a>
      </div>
      <h2>Appointments</h2>
      <ul>
        <li>Professor, Department of Physics and Astronomy, University of Waterloo</li>
        <li>Founding Faculty Member, Waterloo Centre for Astrophysics</li>
        <li>Associate Faculty, Cosmology and Gravitation Group, Perimeter Institute</li>
      </ul>
      <h2>Education and earlier appointments</h2>
      <p>PhD, Princeton University Observatory (2004). Former fellow at the Institute for Theory and Computation, Harvard-Smithsonian Center for Astrophysics (2004–2007), and Distinguished Research Fellow at Perimeter Institute (2008–2009).</p>
      <h2>Scholarly record</h2>
      <p>Complete publications are available through arXiv, INSPIRE, NASA ADS, and Google Scholar. Talks, public writing, teaching, and supervised researchers are maintained in the sections of this site.</p>
      <div className="profile-links">{externalProfiles.map((profile) => <a href={profile.href} key={profile.label} target="_blank" rel="noreferrer">{profile.label} ↗</a>)}</div>
    </div>
  </>;
}

function LegacyPage({ entry }: { entry: Entry }) {
  return <><PageHero title={entry.title}>{entry.type === "post" ? <p>{entry.date}</p> : null}</PageHero><Content html={entry.html} /></>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  const article = writingPosts.find(post => post.path === path);
  const sharing = {
    "dark-energy-or-a-glitch-in-gravity": { description: "DESI, dark energy and a cosmic glitch: CMB-only predictions, a model-conditioned gravity result, and the tests still needed.", image: "cosmic-glitch-figure-2", height: 840 },
    "what-can-the-primordial-spectrum-tell-us": { description: "How cosmological assumptions affect primordial-spectrum constraints, and how conditional future CMB forecasts could test competing models.", image: "primordial-spectrum-figure-2", height: 1140 },
    "giving-the-big-bounce-a-local-description": { description: "Niayesh Afshordi and Kristina Giesel's local cuscuton representation of the homogeneous loop quantum cosmology bounce, with its assumptions and limits.", image: "lqc-bounce-ellipse", height: 820 },
  };
  const card = article && sharing[article.slug as keyof typeof sharing];
  if (article && card) {
    const url = `https://nafshordi.com${path}`;
    const image = `https://nafshordi.com/images/writing/${card.image}.png`;
    return {
      title: `${article.title} | Niayesh Afshordi`, description: card.description,
      alternates: { canonical: url },
      openGraph: { type: "article", title: article.title, description: card.description, url,
        siteName: "Niayesh Afshordi", publishedTime: article.date,
        images: [{ url: image, width: 1200, height: card.height, alt: article.title }] },
      twitter: { card: "summary_large_image", title: article.title, description: card.description, images: [image] },
    };
  }
  if (path === "/2026/09/22/where-could-inflation-begin/") {
    const title = "Where Could Inflation Begin?";
    const description = "Niayesh Afshordi explains a new quadratic-gravity inflation result with Ruolin Liu, its testable CMB predictions, and its open questions.";
    const url = `https://nafshordi.com${path}`;
    return {
      title: `${title} | Niayesh Afshordi`,
      description,
      alternates: { canonical: url },
      openGraph: { type: "article", title, description, url, siteName: "Niayesh Afshordi", publishedTime: "2026-09-22" },
      twitter: { card: "summary", title, description },
    };
  }
  if (path === "/2026/09/21/remembering-rafael-sorkin-fqxi/") {
    const title = "Remembering Rafael Sorkin";
    const description = "Niayesh Afshordi's remembrance of Rafael Sorkin, first published by FQXi on September 21, 2026.";
    const url = `https://nafshordi.com${path}`;
    const image = "https://nafshordi.com/images/news/remembering-rafael-sorkin-fqxi.png";
    return {
      title: `${title} | Niayesh Afshordi`,
      description,
      alternates: { canonical: url },
      openGraph: {
        type: "article", title, description, url, siteName: "Niayesh Afshordi", publishedTime: "2026-09-21",
        images: [{ url: image, width: 1200, height: 470, alt: "Rafael Sorkin writing on a blackboard and seated for a portrait" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }
  if (path !== "/2026/08/01/do-physicists-have-faith/") return {};

  const title = "Do Physicists Have Faith?";
  const description = "Brian Keating, Adam Frank, Phil Halper, and Niayesh Afshordi approach belief, evidence, and dogma at the frontiers of physics from different directions.";
  const url = `https://nafshordi.com${path}`;
  const image = "https://nafshordi.com/images/writing/physicists-faith-evidence-prism.png";

  return {
    title: `${title} | Niayesh Afshordi`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Niayesh Afshordi",
      publishedTime: "2026-08-01",
      images: [{ url: image, width: 1672, height: 941, alt: "Four people in a dark, book-lined study debate around a table as a beam of starlight passes through a glass prism, splitting into colored rays across papers and an open book." }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  let body: React.ReactNode;

  if (slug.length === 1 && slug[0] === "research") body = <ResearchPage />;
  else if (slug.length === 1 && slug[0] === "group") body = <PeoplePage />;
  else if (slug.length === 1 && (slug[0] === "publications" || slug[0] === "papers")) body = <PublicationsPage />;
  else if (slug.length === 1 && slug[0] === "talks") body = <TalksPage />;
  else if (slug.length === 1 && slug[0] === "news") body = <NewsPage />;
  else if (slug.length === 1 && slug[0] === "updates") body = <UpdatesPage />;
  else if (slug.join("/") === "battle-of-the-big-bang") body = <BattleOfBigBangPage />;
  else if (slug.length === 1 && slug[0] === "cv") body = <CvPage />;
  else if (slug.length === 1 && slug[0] === "archive") body = <ArchivePage />;
  else if (slug.join("/") === "welcome/news") body = <UpdatesPage />;
  else if (slug.join("/") === "welcome/for-public") body = <NewsPage />;
  else if (slug.join("/") === "welcome/my-talks") body = <TalksPage />;
  else if (slug.join("/") === "welcome/original-home") {
    const entry = entries.find((item) => item.path === "/");
    if (!entry) notFound();
    body = <LegacyPage entry={{ ...entry, title: "Original WordPress homepage" }} />;
  }
  else {
    const entry = allEntries.find((item) => item.path === path);
    if (!entry) notFound();
    body = <LegacyPage entry={entry} />;
  }

  return <SiteFrame>{body}</SiteFrame>;
}

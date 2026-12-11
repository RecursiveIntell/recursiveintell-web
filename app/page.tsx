import { FrontDoor } from "./components/consulting/FrontDoor";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StudioHeader, StudioFooter } from "./components/StudioChrome";
import { nvidiaContribution, nvidiaProxyContribution } from "./data/achievements";
import { pageMetadata } from "./lib/page-metadata";
import { contact, site } from "./config/site";
import styles from "./home.module.css";

export const metadata: Metadata = pageMetadata("/", {
  title: { absolute: "RecursiveIntell | Josh Stevenson, AI Systems Engineer" },
  description: site.description,
  openGraph: { title: "AI you can look inside. | RecursiveIntell" },
});

const identity = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, url: site.url, description: site.description },
    { "@type": "Person", name: contact.name, jobTitle: contact.role, url: `${site.url}/josh`, email: contact.email, sameAs: ["https://github.com/RecursiveIntell", "https://x.com/RecursiveIntell"] },
    { "@type": "Organization", name: site.name, url: site.url, founder: { "@type": "Person", name: contact.name } },
  ],
};

const work = [
  { index: "01", type: "UPSTREAM / NVIDIA PAIR", title: "Make a trust change mean something.", body: "Notify peers only after a new endorsement is saved. Test what happens when the write fails or the endorsement already exists.", href: nvidiaContribution.pullRequest, action: `Merged PR #62 · ${nvidiaContribution.dateLabel}` },
  { index: "02", type: "RUNTIME / ARES", title: "Keep a working release within reach.", body: "Separate the active agent runtime from the development checkout, so a candidate can be staged before the selected release changes.", href: "/work/ares-runtime-case", action: "Read the runtime case study" },
  { index: "03", type: "RETRIEVAL / SEMANTIC MEMORY", title: "Keep the source attached to the answer.", body: "Store records in SQLite, leave indexes rebuildable, and distinguish what the search did from whether the retrieved claim is true.", href: "/proof", action: "Explore the retrieval demonstration" },
];

function Arrow({ external = false }: { external?: boolean }) {
  return <span aria-hidden="true">{external ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <main className="studio-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(identity) }} />
      <StudioHeader />
      <div className={styles.home}>
        <section className={`${styles.shell} ${styles.hero}`} aria-labelledby="home-title">
          <div className={styles.copy}>
            <p className={styles.kicker}><i /> INDEPENDENT AI SYSTEMS ENGINEERING</p>
            <h1 id="home-title">AI you can<br /><em>look inside.</em></h1>
            <p className={styles.lede}>I’m <Link href="/josh">Josh Stevenson</Link>. I help small businesses cut paperwork with automation and custom software. I also build the agent and memory systems behind AI tools.</p>
            <div className={styles.actions}>
              <Link href="/services" className={styles.primary}>Find business solutions <Arrow /></Link>
              <Link href="/work" className={styles.secondary}>Explore engineering <Arrow /></Link>
            </div>
          </div>
          <figure className={styles.figure}>
            <div className={styles.figureHead}><span>RI / STUDIO OBJECT 01</span><span aria-hidden="true">✧</span></div>
            <div className={styles.image}><Image src="/brand/recursive-aperture-sculpture.png" alt="" fill sizes="(max-width: 760px) 91vw, (max-width: 1300px) 43vw, 540px" preload /></div>
            <figcaption><span>RECURSIVE APERTURE</span><span>CONCEPT ART</span></figcaption>
          </figure>
        </section>
        <div className={`${styles.shell} ${styles.strip}`}>
          <Link href="/evidence#nvidia-pair-62" className={styles.signal}><i /> Two merged NVIDIA PAIR PRs <Arrow /></Link>
          <span>RUST / PYTHON / TYPESCRIPT</span><span>ALBERTVILLE, AL · REMOTE U.S.</span>
        </div>
        <div className={styles.shell}><FrontDoor /></div>
        <section className={`${styles.shell} ${styles.section}`} aria-labelledby="systems-title">
          <header className={styles.sectionHeading}>
            <div><p className={styles.kicker}>01 / OPEN-SOURCE SYSTEMS</p><h2 id="systems-title">What I’m building.</h2></div>
            <Link className={styles.textLink} href="/systems">Map the stack <Arrow /></Link>
          </header>
          <div className={styles.productGrid}>
            <Link href="/ares" className={`${styles.product} ${styles.ares}`}>
              <div className={styles.productTop}><span>01 / AGENT EXECUTION</span><Arrow external /></div>
              <svg className={styles.productArt} viewBox="0 0 410 142" aria-hidden="true" fill="none">
                <rect x="23" y="20" width="364" height="102" rx="10" /><path d="M23 46h364 M122 46v76 M50 63h43 M50 81h30 M50 99h45 M147 68h212 M147 86h155 M147 104h177" />
                <circle cx="41" cy="33" r="2"/><circle cx="51" cy="33" r="2"/><circle cx="61" cy="33" r="2"/>
                <path className={styles.artAccent} d="m148 63 7 5-7 5m9 31h35" />
              </svg>
              <h3>Ares</h3><p>A Hermes-compatible agent workbench with managed releases, rollback, and tools you can inspect.</p>
              <div className={styles.productFoot}><span>Explore Ares</span><Arrow /></div>
            </Link>
            <Link href="/mnemes" className={`${styles.product} ${styles.mnemes}`}>
              <div className={styles.productTop}><span>02 / DURABLE MEMORY</span><Arrow external /></div>
              <svg className={styles.productArt} viewBox="0 0 410 142" aria-hidden="true" fill="none">
                <path d="M35 71h340 M205 15v113 M86 41h238 M86 101h238" strokeDasharray="3 5" />
                <path d="m205 20 105 36-105 36L100 56z M100 73l105 36 105-36 M100 90l105 36 105-36" />
                <circle cx="205" cy="56" r="10" className={styles.artAccent}/><path d="M205 56l-66-24M205 56l65 23" className={styles.artAccent}/><circle cx="139" cy="32" r="4"/><circle cx="270" cy="79" r="4"/>
              </svg>
              <h3>Mnemes</h3><p>Self-hosted memory for agents, with durable project records and source history.</p>
              <div className={styles.productFoot}><span>Explore Mnemes</span><Arrow /></div>
            </Link>
          </div>
        </section>
        <section className={`${styles.shell} ${styles.section}`} aria-labelledby="work-title">
          <header className={styles.sectionHeading}>
            <div><p className={styles.kicker}>02 / SELECTED ENGINEERING</p><h2 id="work-title">Read the work.</h2></div>
            <Link className={styles.textLink} href="/evidence">Browse engineering evidence <Arrow /></Link>
          </header>
          <div className={styles.workList}>
            {work.map(item => <article className={styles.workRow} key={item.index}>
              <span className={styles.rowIndex}>{item.index}</span>
              <div><p className={styles.kicker}>{item.type}</p><h3>{item.title}</h3></div>
              <div><p>{item.body}</p><a href={item.href}>{item.action} <Arrow external={item.href.startsWith("https:")} /></a></div>
            </article>)}
          </div>
          <p className={styles.proofNote}>Also merged upstream · <a href={nvidiaProxyContribution.pullRequest}>NVIDIA PAIR #139 <Arrow external /></a>, a test-only regression improvement credited in the <a href={nvidiaProxyContribution.releaseNotes}>1.1 release notes</a>. The contributions do not imply affiliation with NVIDIA.</p>
        </section>
        <section className={`${styles.shell} ${styles.extras}`} aria-label="More from RecursiveIntell">
          <Link href="/portfolio"><span>THE LIBRARY</span><strong>Repositories &amp; Rust crates <Arrow /></strong><p>Browse the public engineering catalog.</p></Link>
          <Link href="/workshop"><span>CIRCUIT WORKSHOP</span><strong>Hardware worth building <Arrow /></strong><p>Explore the public maker catalog and build guides.</p></Link>
          <a href="https://www.recursiveintell.com/game/claw"><span>PLAYABLE EXPERIMENT</span><strong>Play the OpenAI RPG <Arrow external /></strong><p>An action RPG from RecursiveIntell.</p></a>
        </section>
        <section className={`${styles.shell} ${styles.closing}`} aria-labelledby="contact-title">
          <p className={styles.kicker}>03 / WORK WITH ME</p>
          <h2 id="contact-title">What are you<br /><em>trying to build?</em></h2>
          <p>I’m open to engineering roles and focused consulting on agent infrastructure, developer tools, and local AI. Tell me what you’re working on and where it’s getting stuck.</p>
          <div className={styles.actions}><Link href="/contact/project" className={styles.primary}>Start a project <Arrow external /></Link><Link className={styles.secondary} href="/contact">Hiring or collaborating? <Arrow /></Link></div>
        </section>
      </div>
      <StudioFooter />
    </main>
  );
}

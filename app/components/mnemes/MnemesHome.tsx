import Link from "next/link";
import { Footer, Header, StatusBadge } from "../SiteChrome";
import { DeploymentPaths } from "../DeploymentPaths";
import { MeshStory } from "../MeshStory";
import { coreLinks, statusLanes } from "../../content";

const layerMap = [
  { title: "Store · semantic-memory", description: "SQLite keeps the durable record. Search indexes are rebuildable." },
  { title: "Connect · semantic-memory-mcp", description: "An MCP server exposes a selected set of tools to the agent." },
  { title: "Route · Mnemes", description: "The self-hosted server keeps per-device shards and routes authorized searches." },
];

export function MnemesHome() {
  return (
    <main className="studio-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Mnemes", applicationCategory: "DeveloperApplication",
        description: "A self-hosted agent memory server with scoped search and source history.", url: "https://recursiveintell.com/mnemes", codeRepository: coreLinks.mnemesGithub,
      }) }} />
      <Header />
      <section className="studio-shell ri-product-hero is-memory" aria-labelledby="mnemes-title">
        <div>
          <p className="studio-eyebrow">02 / MNEMES · A RecursiveIntell system</p>
          <h1 id="mnemes-title">Memory with<br /><em>a history.</em></h1>
          <p className="product-lede">A personal, self-hosted agent memory server. Keep project context across sessions and preserve the source records behind it.</p>
          <div className="studio-actions">
            <a className="studio-button primary" href="#setup">Choose a setup <span aria-hidden="true">↓</span></a>
            <Link className="studio-text-link" href="/proof">Try the retrieval demo <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="product-boundary">The current design routes search across authorized server-side shards. Continuous device-owned replication is a separate development target.</p>
        </div>
        <div className="ri-product-instrument">
          <p>THE MEMORY STACK / THREE LAYERS</p>
          <ol>{layerMap.map((layer, index) => <li key={layer.title}><span>0{index + 1}</span><div><strong>{layer.title}</strong><small>{layer.description}</small></div></li>)}</ol>
          <Link className="studio-text-link" href="/platform">See how the layers fit ↗</Link>
        </div>
      </section>
      <section className="studio-section studio-shell" id="setup" aria-labelledby="setup-title">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">01 / SETUP PATHS</p><h2 id="setup-title">Start with <em>what you have.</em></h2></div><p>Put memory beside your current agent or run the server on your own hardware. Node R1 is an optional prototype, not a requirement.</p></div>
        <DeploymentPaths />
      </section>
      <section className="studio-section studio-shell" aria-labelledby="route-title">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">02 / AN INTERACTIVE ILLUSTRATION</p><h2 id="route-title">Follow a query <em>across devices.</em></h2></div><p>Compare routed search today with the proposed replication design. The data and device states in this illustration are examples.</p></div>
        <MeshStory />
      </section>
      <section className="studio-section studio-shell" aria-labelledby="scope-title">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">03 / SOFTWARE STATUS</p><h2 id="scope-title">What exists.<br /><em>What’s next.</em></h2></div><p>A receipt can show how a search ran. It cannot establish factual truth or permission to act.</p></div>
        <div className="ri-architecture-grid">{statusLanes.map(lane => <article className="ri-architecture-card" key={lane.title}>
          <StatusBadge tone={lane.status === "released" ? "released" : "development"}>{lane.status}</StatusBadge>
          <h3>{lane.title}</h3><p>{lane.body}</p>
        </article>)}</div>
        <div className="studio-actions" style={{marginTop: 24}}>
          <Link className="studio-text-link" href="/product">Read the server guide ↗</Link>
          <Link className="studio-text-link" href="/node">Explore the Node R1 prototype ↗</Link>
          <a className="studio-text-link" href={coreLinks.mnemesGithub}>Read the source ↗</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}

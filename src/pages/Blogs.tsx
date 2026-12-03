import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BlogArticle, getPublishedArticle, getPublishedArticles } from '../../services/blogApi';
import './blogs.css';

const featuredPosts = [
  { category: 'Cybersecurity', title: 'Inside the modern security operations stack', excerpt: 'How detection, context and response come together in a practical security workflow.', author: 'Security desk', read: '6 min read', image: 'photo-1555949963-ff9fe0c870eb', alt: 'Code displayed on a computer screen' },
  { category: 'AI harness', title: 'AI harness engineering: beyond the prompt', excerpt: 'Tools, memory, guardrails and evaluation that turn a model into a dependable agent.', author: 'AI research', read: '9 min read', image: 'photo-1677442136019-21780ecad995', alt: 'Abstract artificial intelligence visual' },
  { category: 'Local LLMs', title: 'Running local language models on edge hardware', excerpt: 'A field guide to private inference, small models and single-board computers.', author: 'Edge lab', read: '7 min read', image: 'photo-1518770660439-4636190af475', alt: 'Single-board computer and electronic components' },
  { category: 'Zero trust', title: 'Zero trust is a design practice, not a product', excerpt: 'Identity, device posture and least privilege as continuous decisions.', author: 'Cloud security', read: '5 min read', image: 'photo-1563013544-824ae1b704d3', alt: 'Laptop showing a secure digital interface' },
  { category: 'RAG & MCP', title: 'Connect private knowledge to AI with RAG and MCP', excerpt: 'Ground answers in trusted data and give agents controlled access to tools.', author: 'Applied AI', read: '8 min read', image: 'photo-1516321318423-f06f85e504b3', alt: 'People collaborating around a laptop' },
  { category: 'Threat intel', title: 'From threat feeds to actionable intelligence', excerpt: 'Enrich signals, connect indicators and help analysts focus on what matters.', author: 'Threat research', read: '6 min read', image: 'photo-1519389950473-47ba0277781c', alt: 'Technology team working together' },
];

const morePosts = [
  { category: 'Infrastructure', title: 'Designing resilient infrastructure for AI workloads', excerpt: 'Plan for availability, isolation, observability and predictable costs.', author: 'Cloud notes', read: '5 min read', image: 'photo-1558494949-ef010cbdcc31', alt: 'Server racks in a data center' },
  { category: 'Privacy', title: 'Private AI: keeping sensitive data close', excerpt: 'When local inference and controlled data paths make business sense.', author: 'Privacy lab', read: '7 min read', image: 'photo-1526378722484-bd91ca387e72', alt: 'Digital code and network visualization' },
  { category: 'Architecture', title: 'Building guardrails for autonomous AI agents', excerpt: 'Permission boundaries, audit trails and human approval at the right moments.', author: 'Agent systems', read: '10 min read', image: 'photo-1451187580459-43490279c0fa', alt: 'Planet earth with digital network connections' },
];

const imageUrl = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const BlogCard: React.FC<{ post: typeof featuredPosts[number] }> = ({ post }) => (
  <article className="blog-card">
    <div className="blog-card-image"><img loading="lazy" src={imageUrl(post.image)} alt={post.alt} /><span className="blog-card-tag">{post.category}</span></div>
    <div className="blog-card-body"><h3>{post.title}</h3><p>{post.excerpt}</p><div className="blog-meta"><span className="blog-author"><i className="blog-avatar" />{post.author}</span><span className="blog-readtime">{post.read}</span></div></div>
  </article>
);

const BlogArticleDetail: React.FC<{ slug: string }> = ({ slug }) => {
  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    void getPublishedArticle(slug).then(setArticle).catch(() => setArticle(null)).finally(() => setLoading(false));
  }, [slug]);

  return <div className="blogs-page"><div className="blogs-wrap"><main className="blog-article-detail">{loading ? <p>Loading article…</p> : !article ? <><div className="blogs-kicker">FIELDNOTES / ARTICLE</div><h1>Article not found</h1><p>This article may be a draft or its link may have changed.</p></> : <><div className="blogs-kicker">{article.category} / FIELDNOTES</div><h1>{article.title}</h1><p className="blog-article-excerpt">{article.excerpt}</p><div className="blog-article-meta">{article.author} · {article.readTime}</div>{article.coverImageUrl && <img className="blog-article-cover" src={article.coverImageUrl} alt={article.title} />}<div className="blog-article-content">{article.content.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></>}</main><footer className="blogs-article-footer"><a href="/blogs">← Back to Blogs</a></footer></div></div>;
};

const Blogs: React.FC = () => {
  const { slug } = useParams();
  const [publishedPosts, setPublishedPosts] = useState<BlogArticle[]>([]);
  useEffect(() => {
    document.title = slug ? 'Article | Fieldnotes — Elshaddai Cloud Solutions' : 'Blogs | Fieldnotes — Elshaddai Cloud Solutions';
  }, [slug]);
  useEffect(() => { void getPublishedArticles().then(setPublishedPosts).catch(() => setPublishedPosts([])); }, []);
  if (slug) return <BlogArticleDetail slug={slug} />;

  const dynamicCards = publishedPosts.map(post => ({ category: post.category, title: post.title, excerpt: post.excerpt, author: post.author, read: post.readTime, date: post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '', alt: post.title, coverImage: post.coverImageUrl, href: `/blogs/${post.slug}` }));
  const renderDynamicCard = (post: typeof dynamicCards[number]) => <Link className="blog-card is-linked" key={post.title} to={post.href}><div className="blog-card-image"><img loading="lazy" src={post.coverImage} alt={post.alt} /><span className="blog-card-tag">{post.category}</span></div><div className="blog-card-body"><h3>{post.title}</h3><p>{post.excerpt}</p><div className="blog-meta"><span className="blog-author"><i className="blog-avatar" />{post.author}</span><span className="blog-date">{post.date}</span><span className="blog-readtime">{post.read}</span></div></div></Link>;

  return (
  <div className="blogs-page">
    <div className="blogs-wrap">
      <section className="blogs-hero">
        <div className="blogs-hero-content"><div className="blogs-eyebrow">Featured / Security engineering</div><h1>Building a safer world with intelligent systems.</h1><p>Explore practical ideas at the intersection of cybersecurity, AI harnesses and private, locally-run intelligence.</p><div className="blogs-hero-bottom"><span className="blogs-pill">Editor's pick</span><span>8 min read</span><span>·</span><span>December 2026</span></div></div>
        <span className="blogs-hero-arrow" aria-hidden="true">↗</span>
      </section>

      <section className="blogs-section" id="latest"><div className="blogs-section-head"><div><div className="blogs-kicker">The journal</div><h2>Recent blog posts</h2></div><a className="blogs-view-all" href="#all-articles">Explore all articles ↗</a></div><div className="blogs-featured-grid">{dynamicCards.map(renderDynamicCard)}{featuredPosts.map(post => <BlogCard key={post.title} post={post} />)}</div></section>

      <section className="blogs-topic-band" id="topics"><div><div className="blogs-kicker">Browse by interest</div><h2>Ideas for the systems we build next.</h2><p>Short, practical reads for builders, defenders and curious technologists.</p></div><div className="blogs-topic-list">{['Cybersecurity', 'AI harnesses', 'Local LLMs', 'Agentic workflows', 'Cloud security', 'RAG & MCP', 'Threat intelligence', 'Edge computing'].map(topic => <a className="blogs-topic" key={topic} href="#latest">{topic}</a>)}</div></section>

      <section className="blogs-section blogs-latest" id="all-articles"><div className="blogs-section-head"><div><div className="blogs-kicker">More to explore</div><h2>Perspectives from the field</h2></div><a className="blogs-view-all" href="#newsletter">Stay in the loop ↗</a></div><div className="blogs-latest-grid">{morePosts.map(post => <BlogCard key={post.title} post={post} />)}</div></section>

      <section className="blogs-newsletter" id="newsletter"><div className="blogs-kicker">THE FIELDNOTES BRIEFING</div><h2>Curiosity, delivered.</h2><p>One thoughtful briefing on security and AI. No noise, just useful signal.</p><a href="mailto:elshaddai.cloud@hotmail.com?subject=Fieldnotes%20Briefing">Get the briefing <span>↗</span></a></section>

      <footer className="blogs-footer" id="about"><div className="blogs-footer-top"><div><div className="blogs-footer-brand">fieldnotes<span>.</span></div><p>Practical perspectives on cybersecurity, intelligent systems and the infrastructure behind them.</p></div><div className="blogs-footer-note">Built for people who secure, design and shape what comes next.</div></div><div className="blogs-footer-links"><div><h4>Explore</h4><a href="#latest">Latest articles</a><a href="#topics">Topics</a><a href="#all-articles">Research notes</a></div><div><h4>Technology</h4><a href="#topics">Cybersecurity</a><a href="#topics">Local AI</a><a href="#topics">Agentic systems</a></div><div><h4>Company</h4><a href="/about-us">About</a><a href="#newsletter">Newsletter</a><a href="mailto:elshaddai.cloud@hotmail.com">Contact</a><a href="/admin/blogs">Admin sign in</a></div><div><h4>Follow</h4><a href="#about">LinkedIn ↗</a><a href="#about">GitHub ↗</a><a href="#about">YouTube ↗</a></div></div><div className="blogs-footer-bottom"><span>© 2026 Elshaddai Cloud Solutions. All rights reserved.</span><span>Security-minded. Future-focused.</span></div></footer>
    </div>
  </div>
  );
};

export default Blogs;

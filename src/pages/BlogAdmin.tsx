import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminLogin, BlogArticle, getAdminArticles, saveArticle, updateArticlePublished } from '../../services/blogApi';
import './blogs.css';
import './blog-admin.css';

const BlogAdmin: React.FC = () => {
  const [token, setToken] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    document.title = 'Blog Admin | Elshaddai Cloud Solutions';
    setToken(sessionStorage.getItem('blogAdminToken') || '');
    setEmail(sessionStorage.getItem('blogAdminEmail') || '');
  }, []);

  const loadArticles = async (session: string) => {
    const list = await getAdminArticles(session);
    setArticles(list);
  };

  useEffect(() => {
    if (!token) return;
    void loadArticles(token).catch(error => {
      setNotice(error.message || 'Could not load articles.');
      if (error.message.includes('Sign in with an administrator')) {
        sessionStorage.removeItem('blogAdminToken');
        sessionStorage.removeItem('blogAdminEmail');
        setToken('');
      }
    });
  }, [token]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true); setNotice('');
    try {
      const result = await adminLogin(email.trim(), password);
      sessionStorage.setItem('blogAdminToken', result.token);
      sessionStorage.setItem('blogAdminEmail', result.email);
      setToken(result.token);
      setEmail(result.email);
      setPassword('');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Sign-in failed. Check the email and password.');
    } finally { setBusy(false); }
  };

  const handlePhoto = (file?: File) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) { setNotice('Choose a JPG, PNG, WebP, or GIF image.'); return; }
    if (file.size > 10 * 1024 * 1024) { setNotice('Choose an image smaller than 10 MB.'); return; }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSaveArticle = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const form = new FormData(formElement);
    const title = String(form.get('title') || '').trim();
    const category = String(form.get('category') || '').trim();
    const excerpt = String(form.get('excerpt') || '').trim();
    const content = String(form.get('content') || '').trim();
    if (!title || !category || !excerpt || !content || !photo) {
      setNotice(!photo ? 'Add a cover photo before saving this article.' : 'Complete the title, topic, summary, and article body.');
      return;
    }
    setBusy(true); setNotice('');
    try {
      const result = await saveArticle(token, { title, category, excerpt, content, published: submitter?.value === 'publish', photo });
      setNotice(result.published ? 'Article published. It is now listed on Blogs.' : 'Draft saved.');
      setPhoto(null); setPhotoPreview(''); formElement.reset();
      await loadArticles(token);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not save the article.');
    } finally { setBusy(false); }
  };

  const setPublished = async (article: BlogArticle, published: boolean) => {
    setBusy(true);
    try {
      await updateArticlePublished(token, article.slug, published);
      await loadArticles(token);
      setNotice(published ? 'Article published.' : 'Article moved to drafts.');
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not update this article.'); }
    finally { setBusy(false); }
  };

  const logout = () => {
    sessionStorage.removeItem('blogAdminToken');
    sessionStorage.removeItem('blogAdminEmail');
    setToken(''); setEmail(''); setArticles([]); setNotice('');
  };

  if (!token) return <div className="blogs-page"><div className="blogs-wrap"><header className="blogs-header"><Link className="blogs-brand" to="/blogs"><span className="blogs-brand-mark">✳</span> fieldnotes<span className="blogs-brand-dot">.</span></Link><Link className="blogs-header-cta" to="/blogs">View Blogs ↗</Link></header><main className="blog-admin-shell"><section className="blog-admin-panel blog-login-panel"><div className="blogs-kicker">ELSHADDAI / BLOG ADMIN</div><h1>Sign in to publish.</h1><p>Use one of the approved administrator email addresses and the admin password.</p><form onSubmit={handleLogin} className="blog-admin-form"><label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} required autoComplete="username" /></label><label>Password<input type="password" value={password} onChange={event => setPassword(event.target.value)} required autoComplete="current-password" /></label><button disabled={busy}>{busy ? 'Signing in…' : 'Sign in securely ↗'}</button></form>{notice && <p className="blog-admin-notice" role="status">{notice}</p>}</section></main></div></div>;

  return <div className="blogs-page"><div className="blogs-wrap"><header className="blogs-header"><Link className="blogs-brand" to="/blogs"><span className="blogs-brand-mark">✳</span> fieldnotes<span className="blogs-brand-dot">.</span></Link><div className="blog-admin-account">{email}<button onClick={logout}>Sign out</button></div></header><main className="blog-admin-shell blog-admin-dashboard"><section className="blog-admin-panel"><div className="blogs-kicker">EDITORIAL WORKSPACE</div><h1>Publish a fieldnote.</h1><p>Write a practical article, add a cover image, and publish it to the public blog.</p><form className="blog-admin-form" onSubmit={handleSaveArticle}><label>Article title<input name="title" required maxLength={120} placeholder="A clear, specific headline" /></label><div className="blog-admin-two"><label>Topic<input name="category" required maxLength={40} placeholder="Cybersecurity" /></label><label>Short summary<input name="excerpt" required maxLength={220} placeholder="What should readers take away?" /></label></div><label>Article body<textarea name="content" rows={12} required placeholder="Write the article here…" /></label><label className="blog-upload-label">Cover photo<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={event => handlePhoto(event.target.files?.[0])} /><small>Image files up to 10 MB. JPG, PNG, WebP or GIF.</small></label>{photoPreview && <img className="blog-upload-preview" src={photoPreview} alt="Selected cover preview" />}<div className="blog-admin-actions"><button name="intent" value="draft" disabled={busy}>Save draft</button><button className="is-publish" name="intent" value="publish" disabled={busy}>Publish article ↗</button></div></form>{notice && <p className="blog-admin-notice" role="status">{notice}</p>}</section><aside className="blog-admin-list"><div className="blogs-kicker">YOUR ARTICLES</div><h2>{articles.length} {articles.length === 1 ? 'article' : 'articles'}</h2>{articles.length === 0 && <p>Saved drafts and published posts will appear here.</p>}{articles.map(article => <article className="blog-admin-item" key={article.slug}><div><strong>{article.title}</strong><small>{article.category} · {article.published ? 'Published' : 'Draft'}</small></div><button disabled={busy} onClick={() => void setPublished(article, !article.published)}>{article.published ? 'Unpublish' : 'Publish'}</button></article>)}</aside></main></div></div>;
};

export default BlogAdmin;

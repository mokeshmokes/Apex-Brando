import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { getBlogPostBySlug, getFeaturedBlogPosts } from '../data';

const BlogPost = () => {
    const { slug } = useParams();
    const post = getBlogPostBySlug(slug);
    const relatedPosts = getFeaturedBlogPosts(3);

    useEffect(() => {
        if (post) {
            document.title = post.seo.title;
            const metaDescription = document.querySelector('meta[name="description"]');
            if (metaDescription) {
                metaDescription.setAttribute('content', post.seo.description);
            }
        }
    }, [post]);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <article className="blog-post-page">
            <header className="post-header">
                <div className="container">
                    <Link to="/blog" className="back-link">← Back to Blog</Link>
                    <div className="post-meta">
                        <span className="category">{post.category}</span>
                        <span className="read-time">{post.readTime}</span>
                        <time dateTime={post.publishedDate}>
                            {new Date(post.publishedDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </time>
                    </div>
                    <h1>{post.title}</h1>
                    <div className="author-info">
                        <img src={post.author.avatar} alt={post.author.name} />
                        <div>
                            <strong>{post.author.name}</strong>
                            <span>{post.author.role}</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="post-featured-image">
                <img src={post.featuredImage} alt={post.title} />
            </div>

            <div className="post-content">
                <div className="container">
                    <div className="content-wrapper">
                        <div dangerouslySetInnerHTML={{ __html: post.content }} />
                    </div>

                    <div className="post-footer">
                        <div className="tags">
                            {post.tags.map(tag => (
                                <span key={tag} className="tag">#{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {relatedPosts.length > 0 && (
                <section className="related-posts">
                    <div className="container">
                        <h2>Related Articles</h2>
                        <div className="related-posts-grid">
                            {relatedPosts.filter(p => p.id !== post.id).slice(0, 2).map(relatedPost => (
                                <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`} className="related-post-card">
                                    <img src={relatedPost.featuredImage} alt={relatedPost.title} />
                                    <h3>{relatedPost.title}</h3>
                                    <p>{relatedPost.excerpt}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </article>
    );
};

export default BlogPost;

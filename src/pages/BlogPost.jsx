import { useParams, Link, Navigate } from 'react-router-dom';
import { getBlogPostBySlug, getFeaturedBlogPosts } from '../data';
import SEO from '../components/common/SEO';
import PageTransition from '../components/common/PageTransition';

const BlogPost = () => {
    const { slug } = useParams();
    const post = getBlogPostBySlug(slug);
    const relatedPosts = getFeaturedBlogPosts(3);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt || post.seo?.description,
        image: post.featuredImage ? [post.featuredImage] : [],
        datePublished: post.publishedDate,
        author: {
            '@type': 'Person',
            name: post.author?.name || 'Apex Brando Team',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Apex Brando',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.apexbrando.com/favicon.svg',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://www.apexbrando.com/blog/${post.slug}`,
        },
    };


    return (
        <PageTransition>
            <SEO
                title={post.seo?.title || `${post.title} | Apex Brando Blog`}
                description={post.seo?.description || post.excerpt}
                ogImage={post.featuredImage}
                ogType="article"
                canonical={`https://www.apexbrando.com/blog/${post.slug}`}
                keywords={post.tags}
                schema={articleSchema}
            />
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
        </PageTransition>
    );
};

export default BlogPost;

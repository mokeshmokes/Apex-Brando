import { Link } from 'react-router-dom';
import { getAllBlogPosts, getBlogCategories } from '../data';
import SEO from '../components/common/SEO';
import PageTransition from '../components/common/PageTransition';

const Blog = () => {
    const posts = getAllBlogPosts();
    const categories = getBlogCategories();

    return (
        <PageTransition>
            <SEO
                title="Insights & Articles | Apex Brando"
                description="Expert strategies, tips, and actionable insights on social media marketing, personal branding, video production, and business scaling."
                canonical="https://www.apexbrando.com/blog"
                keywords="social media blog, brand growth tips, video marketing strategy, digital agency insights"
            />
            <div className="blog-page">
                <section className="blog-hero">
                    <div className="container">
                        <h1>Blog & Insights</h1>
                        <p>Expert strategies, tips, and insights for social media and brand growth</p>
                    </div>
                </section>

                <section className="blog-content">
                    <div className="container">
                        <div className="blog-categories">
                            <Link to="/blog" className="category-tag active">All Posts</Link>
                            {categories.map(category => (
                                <Link
                                    key={category.id}
                                    to={`/blog?category=${category.slug}`}
                                    className="category-tag"
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </div>

                        <div className="blog-grid">
                            {posts.map(post => (
                                <article key={post.id} className="blog-card">
                                    <Link to={`/blog/${post.slug}`}>
                                        <div className="blog-image">
                                            <img src={post.featuredImage} alt={post.title} />
                                        </div>
                                        <div className="blog-content">
                                            <div className="blog-meta">
                                                <span className="category">{post.category}</span>
                                                <span className="read-time">{post.readTime}</span>
                                            </div>
                                            <h2>{post.title}</h2>
                                            <p>{post.excerpt}</p>
                                            <div className="blog-author">
                                                <img src={post.author.avatar} alt={post.author.name} />
                                                <div>
                                                    <strong>{post.author.name}</strong>
                                                    <span>{post.author.role}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Blog;


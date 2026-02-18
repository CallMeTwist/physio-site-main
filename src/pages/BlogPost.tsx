import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Link, useParams } from "react-router-dom";
import { Clock, ArrowLeft, Tag, Calendar, User, Share2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import api from "@/services/api";
import { Blog as BlogType } from "@/types";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<BlogType | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch single blog post
  useEffect(() => {
    const fetchBlog = async () => {
      if (!slug) return;

      try {
        setLoading(true);
        const response = await api.get<BlogType>(`/blogs/${slug}`);
        setBlog(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("Failed to load article. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  // Fetch related blogs (same category, exclude current blog)
  useEffect(() => {
    const fetchRelatedBlogs = async () => {
      if (!blog || !blog.category) return;

      try {
        const response = await api.get("/blogs", {
          params: {
            category: blog.category.slug,
            per_page: 4,
          },
        });

        // Filter out current blog and limit to 3
        const filtered = response.data.data
          .filter((b: BlogType) => b.id !== blog.id)
          .slice(0, 3);
        
        setRelatedBlogs(filtered);
      } catch (err) {
        console.error("Error fetching related blogs:", err);
      }
    };

    if (blog) {
      fetchRelatedBlogs();
    }
  }, [blog]);

  // Format date
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Calculate read time
  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  };

 // Get author name (now a simple string directly from the blog object)
  const getAuthorName = () => {
    // Check if author_name exists and isn't an empty string
    if (blog?.author_name && blog.author_name.trim() !== "") {
      return blog.author_name;
    }
    
    return "Dr. Edison Eluke"; // Default fallback
  };

  // Get author initials for avatar
  const getAuthorInitials = () => {
    const name = getAuthorName();
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Handle share (you can implement actual sharing logic)
  const handleShare = async () => {
    if (navigator.share && blog) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.excerpt || blog.title,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled or failed:", err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  // Loading state
  if (loading) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container-width mx-auto text-center">
            <p className="text-muted-foreground">Loading article...</p>
          </div>
        </section>
      </Layout>
    );
  }

  // Error state
  if (error || !blog) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container-width mx-auto text-center">
            <p className="text-destructive mb-4">{error || "Article not found"}</p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient section-padding pb-8">
        <div className="container-width mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4">
              {blog.category && (
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary bg-secondary px-3 py-1 rounded-full">
                  <Tag className="w-3 h-3" />
                  {blog.category.name}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 leading-tight">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {getAuthorName()}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(blog.published_at)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {calculateReadTime(blog.content)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {blog.featured_image && (
        <section className="bg-background">
          <div className="container-width mx-auto px-4 md:px-6 lg:px-8">
            <div className="relative -mt-4 rounded-2xl overflow-hidden shadow-xl">
              <img
                src={`http://localhost:8000/storage/${blog.featured_image}`}
                alt={blog.title}
                className="w-full h-64 md:h-96 lg:h-[500px] object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="section-padding bg-background">
        <div className="container-width mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <article className="lg:col-span-8">
              {/* Excerpt */}
              {blog.excerpt && (
                <div className="mb-8 p-6 bg-secondary/30 border-l-4 border-primary rounded-r-lg">
                  <p className="text-lg text-muted-foreground italic leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
              )}

              {/* Content */}
              <div
                className="prose prose-lg max-w-none text-foreground
                  prose-headings:font-serif prose-headings:text-foreground prose-headings:mt-8 prose-headings:mb-4
                  prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6
                  prose-h2:text-2xl prose-h2:font-semibold
                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                  prose-ul:text-muted-foreground prose-ol:text-muted-foreground
                  prose-li:my-1
                  prose-strong:text-foreground prose-strong:font-semibold
                  prose-blockquote:border-l-primary prose-blockquote:bg-secondary/30 prose-blockquote:py-1
                  prose-img:rounded-xl prose-img:shadow-md"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Meta Tags */}
              {blog.meta_tags && blog.meta_tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-border">
                  <h3 className="text-sm font-semibold text-foreground mb-3">
                    Related Topics:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.meta_tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Share Section */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Share this article</p>
                    <div className="flex items-center gap-3">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-2"
                        onClick={handleShare}
                      >
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>
                  </div>
                  <Button asChild>
                    <Link to="/contact">
                      Book a Consultation
                    </Link>
                  </Button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8">
                {/* Author Card */}
                <div className="bg-card rounded-2xl p-6 card-elevated border border-border/50">
                  <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    About the Author
                  </h3>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-serif text-primary">
                        {getAuthorInitials()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{getAuthorName()}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Licensed Physiotherapist with over 12 years of experience in orthopedic and sports rehabilitation.
                      </p>
                      <Link
                        to="/about"
                        className="text-sm text-primary hover:underline mt-2 inline-block"
                      >
                        Read full bio →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Table of Contents - Optional, you can make this dynamic */}
                <div className="bg-secondary/50 rounded-2xl p-6">
                  <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    In This Article
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Scroll through to explore the key points covered in this comprehensive guide.
                  </p>
                </div>

                {/* CTA Card */}
                <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                  <h3 className="font-serif text-lg font-semibold mb-2">
                    Need Personalized Help?
                  </h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">
                    Book a consultation to get a treatment plan tailored to your needs.
                  </p>
                  <Button
                    variant="secondary"
                    className="w-full bg-card text-foreground hover:bg-card/90"
                    asChild
                  >
                    <Link to="/contact">Schedule Appointment</Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="section-padding bg-muted/50">
          <div className="container-width mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif mb-8 text-center">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedBlogs.map((relatedBlog) => (
                <Link
                  key={relatedBlog.id}
                  to={`/blog/${relatedBlog.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden card-elevated border border-border/50"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    {relatedBlog.featured_image ? (
                      <img
                        src={`http://localhost:8000/storage/${relatedBlog.featured_image}`}
                        alt={relatedBlog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary flex items-center justify-center">
                        <span className="text-muted-foreground text-sm">No image</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      {relatedBlog.category && (
                        <span className="text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-full">
                          {relatedBlog.category.name}
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {calculateReadTime(relatedBlog.content)}
                      </span>
                    </div>
                    <h3 className="font-serif font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {relatedBlog.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default BlogPost;

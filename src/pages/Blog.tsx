import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Clock, ArrowRight, Tag } from "lucide-react";
import api from "@/services/api";
import { Blog as BlogType, Category } from "@/types";

const Blog = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get<Category[]>("/categories");
        setCategories(response.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchCategories();
  }, []);

  // Fetch blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const params: any = { page: currentPage, per_page: 9 };
        
        // Add category filter if not "All"
        if (selectedCategory !== "All") {
          params.category = selectedCategory;
        }

        const response = await api.get("/blogs", { params });
        
        setBlogs(response.data.data);
        setTotalPages(response.data.last_page);
        setError(null);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Failed to load articles. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, selectedCategory]);

  // Handle category filter
  const handleCategoryClick = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setCurrentPage(1); // Reset to first page when changing category
  };

  // Handle load more
  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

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

  // Calculate read time (estimate based on content length)
  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient section-padding">
        <div className="container-width mx-auto text-center">
          <p className="text-primary font-medium mb-3">Patient Education</p>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">
            Health & <span className="text-gradient">Wellness</span> Blog
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert insights, practical tips, and the latest research in
            physiotherapy to help you on your journey to better health.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container-width mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => handleCategoryClick("All")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === "All"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.slug
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category.name}
                {category.blogs_count !== undefined && category.blogs_count > 0 && (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({category.blogs_count})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding bg-background">
        <div className="container-width mx-auto">
          {loading && blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading articles...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">{error}</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No articles found. Check back soon!
              </p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                  <article
                    key={blog.id}
                    className="bg-card rounded-2xl overflow-hidden card-elevated border border-border/50 group"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      {blog.featured_image ? (
                        <img
                          src={`http://localhost:8000/storage/${blog.featured_image}`}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary flex items-center justify-center">
                          <span className="text-muted-foreground text-sm">
                            No image
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        {blog.category && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-full">
                            <Tag className="w-3 h-3" />
                            {blog.category.name}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {calculateReadTime(blog.content)}
                        </span>
                      </div>

                      <h2 className="font-serif text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                        {blog.title}
                      </h2>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                        {blog.excerpt || blog.content.substring(0, 150) + "..."}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {formatDate(blog.published_at)}
                        </span>
                        <Link
                          to={`/blog/${blog.slug}`}
                          className="inline-flex items-center text-sm text-primary font-medium hover:gap-2 gap-1 transition-all"
                        >
                          Read More
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More */}
              {currentPage < totalPages && (
                <div className="text-center mt-12">
                  <button
                    onClick={handleLoadMore}
                    disabled={loading}
                    className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Loading..." : "Load More Articles"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-secondary/50">
        <div className="container-width mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-12 text-center card-elevated max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">
              Stay Informed
            </h2>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter for the latest tips, exercises, and
              insights delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

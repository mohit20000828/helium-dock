import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import BlogLib "../lib/blog";
import Types "../types/common";

mixin (posts : List.List<Types.BlogPost>) {
  /// Create a new blog post. Only callable by the canister controller.
  public shared ({ caller }) func createBlogPost(
    id : Text,
    title : Text,
    slug : Text,
    excerpt : Text,
    content : Text,
    publishedAt : Types.Timestamp,
    author : Text,
  ) : async () {
    if (not caller.isController()) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.create(posts, id, title, slug, excerpt, content, publishedAt, author);
  };

  /// Get all blog posts.
  public query func getAllBlogPosts() : async [Types.BlogPost] {
    BlogLib.getAll(posts);
  };

  /// Get a blog post by slug.
  public query func getBlogPostBySlug(slug : Text) : async ?Types.BlogPost {
    BlogLib.getBySlug(posts, slug);
  };
};

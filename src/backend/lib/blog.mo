import List "mo:core/List";
import Types "../types/common";

module {
  public func create(
    posts : List.List<Types.BlogPost>,
    id : Text,
    title : Text,
    slug : Text,
    excerpt : Text,
    content : Text,
    publishedAt : Types.Timestamp,
    author : Text,
  ) {
    posts.add({ id; title; slug; excerpt; content; publishedAt; author });
  };

  public func getAll(posts : List.List<Types.BlogPost>) : [Types.BlogPost] {
    posts.toArray();
  };

  public func getBySlug(posts : List.List<Types.BlogPost>, slug : Text) : ?Types.BlogPost {
    posts.find(func(p) { p.slug == slug });
  };
};

import List "mo:core/List";
import Types "types/common";
import PracticeApi "mixins/practice-api";
import LessonsApi "mixins/lessons-api";
import ContactApi "mixins/contact-api";
import BlogApi "mixins/blog-api";

actor {
  let sessions = List.empty<Types.PracticeSession>();
  let progress = List.empty<Types.LessonProgress>();
  let contacts = List.empty<Types.ContactSubmission>();
  let posts = List.empty<Types.BlogPost>();

  include PracticeApi(sessions);
  include LessonsApi(progress);
  include ContactApi(contacts);
  include BlogApi(posts);
};

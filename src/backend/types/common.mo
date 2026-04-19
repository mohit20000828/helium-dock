module {
  public type Timestamp = Int;
  public type UserId = Principal;

  public type PracticeSession = {
    instrument : Text;
    duration : Nat;
    date : Timestamp;
    userId : UserId;
  };

  public type LessonProgress = {
    userId : UserId;
    lessonId : Text;
    completed : Bool;
    completedAt : Timestamp;
  };

  public type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    submittedAt : Timestamp;
  };

  public type BlogPost = {
    id : Text;
    title : Text;
    slug : Text;
    excerpt : Text;
    content : Text;
    publishedAt : Timestamp;
    author : Text;
  };
};

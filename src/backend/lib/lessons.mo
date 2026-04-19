import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/common";

module {
  public func markComplete(
    progress : List.List<Types.LessonProgress>,
    userId : Types.UserId,
    lessonId : Text,
  ) {
    // Update existing entry if present, otherwise add new one
    let existing = progress.findIndex(func(p) { p.userId == userId and p.lessonId == lessonId });
    switch (existing) {
      case (?idx) {
        progress.put(
          idx,
          {
            userId;
            lessonId;
            completed = true;
            completedAt = Time.now();
          },
        );
      };
      case null {
        progress.add({
          userId;
          lessonId;
          completed = true;
          completedAt = Time.now();
        });
      };
    };
  };

  public func getProgress(
    progress : List.List<Types.LessonProgress>,
    userId : Types.UserId,
  ) : [Types.LessonProgress] {
    progress.filter(func(p) { p.userId == userId }).toArray();
  };
};

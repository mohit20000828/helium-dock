import List "mo:core/List";
import LessonsLib "../lib/lessons";
import Types "../types/common";

mixin (progress : List.List<Types.LessonProgress>) {
  /// Mark a lesson as completed for the calling user.
  public shared ({ caller }) func markLessonComplete(lessonId : Text) : async () {
    LessonsLib.markComplete(progress, caller, lessonId);
  };

  /// Get all lesson progress for the calling user.
  public query ({ caller }) func getLessonProgress() : async [Types.LessonProgress] {
    LessonsLib.getProgress(progress, caller);
  };
};

import List "mo:core/List";
import PracticeLib "../lib/practice";
import Types "../types/common";

mixin (sessions : List.List<Types.PracticeSession>) {
  /// Save a new practice session for the calling user.
  public shared ({ caller }) func savePracticeSession(instrument : Text, duration : Nat) : async () {
    PracticeLib.saveSession(sessions, instrument, duration, caller);
  };

  /// List all practice sessions for the calling user.
  public query ({ caller }) func listPracticeSessions() : async [Types.PracticeSession] {
    PracticeLib.listSessions(sessions, caller);
  };
};

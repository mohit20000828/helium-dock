import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/common";

module {
  public func saveSession(
    sessions : List.List<Types.PracticeSession>,
    instrument : Text,
    duration : Nat,
    userId : Types.UserId,
  ) {
    let session : Types.PracticeSession = {
      instrument;
      duration;
      date = Time.now();
      userId;
    };
    sessions.add(session);
  };

  public func listSessions(
    sessions : List.List<Types.PracticeSession>,
    userId : Types.UserId,
  ) : [Types.PracticeSession] {
    sessions.filter(func(s) { s.userId == userId }).toArray();
  };
};

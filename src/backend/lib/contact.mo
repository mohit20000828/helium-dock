import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/common";

module {
  public func submit(
    contacts : List.List<Types.ContactSubmission>,
    name : Text,
    email : Text,
    message : Text,
  ) {
    contacts.add({
      name;
      email;
      message;
      submittedAt = Time.now();
    });
  };

  public func listAll(contacts : List.List<Types.ContactSubmission>) : [Types.ContactSubmission] {
    contacts.toArray();
  };
};

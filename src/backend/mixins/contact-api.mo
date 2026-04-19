import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import ContactLib "../lib/contact";
import Types "../types/common";

mixin (contacts : List.List<Types.ContactSubmission>) {
  /// Submit a contact form entry.
  public shared func submitContact(name : Text, email : Text, message : Text) : async () {
    ContactLib.submit(contacts, name, email, message);
  };

  /// List all contact submissions. Only callable by the canister controller.
  public shared ({ caller }) func listContactSubmissions() : async [Types.ContactSubmission] {
    if (not caller.isController()) {
      Runtime.trap("Unauthorized");
    };
    ContactLib.listAll(contacts);
  };
};

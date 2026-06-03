import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import PharmacyTypes "../types/pharmacy";
import Int "mo:core/Int";

mixin (
  submissionHistory : Map.Map<Principal, List.List<PharmacyTypes.SubmissionRecord>>,
) {
  // Return the caller's submission history sorted newest first.
  // Traps for anonymous callers — history requires authentication.
  public shared query ({ caller }) func getCallerSubmissionHistory() : async [PharmacyTypes.SubmissionRecord] {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required to view submission history");
    };
    switch (submissionHistory.get(caller)) {
      case null [];
      case (?list) {
        let arr = list.toArray();
        // Sort newest first by submittedAt
        arr.sort(func(a, b) = Int.compare(b.submittedAt, a.submittedAt));
      };
    };
  };
};

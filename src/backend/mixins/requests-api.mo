import AccessControl "mo:caffeineai-authorization/access-control";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import PharmacyLib "../lib/pharmacy";
import PharmacyTypes "../types/pharmacy";

mixin (
  accessControlState : AccessControl.AccessControlState,
  submissionHistory : Map.Map<Principal, List.List<PharmacyTypes.SubmissionRecord>>,
  submissionCounter : { var nextId : Nat },
) {
  // Submit a refill request — open to guests and registered users
  public shared ({ caller }) func submitRefillRequest(req : PharmacyTypes.RefillRequest) : async () {
    let docCount = req.documentBlobs.size();
    ignore (await PharmacyLib.sendRefillEmail(req, docCount));
    // Store record only for authenticated (non-anonymous) callers
    if (not caller.isAnonymous()) {
      let record : PharmacyTypes.SubmissionRecord = {
        id = submissionCounter.nextId;
        requestType = #refill;
        submittedAt = Time.now();
        status = #received;
        refillData = ?req;
        transferData = null;
      };
      submissionCounter.nextId += 1;
      let existing = switch (submissionHistory.get(caller)) {
        case (?list) list;
        case null List.empty<PharmacyTypes.SubmissionRecord>();
      };
      existing.add(record);
      submissionHistory.add(caller, existing);
    };
  };

  // Submit a transfer request — open to guests and registered users
  public shared ({ caller }) func submitTransferRequest(req : PharmacyTypes.TransferRequest) : async () {
    let docCount = req.base.documentBlobs.size();
    ignore (await PharmacyLib.sendTransferEmail(req, docCount));
    // Store record only for authenticated (non-anonymous) callers
    if (not caller.isAnonymous()) {
      let record : PharmacyTypes.SubmissionRecord = {
        id = submissionCounter.nextId;
        requestType = #transfer;
        submittedAt = Time.now();
        status = #received;
        refillData = null;
        transferData = ?req;
      };
      submissionCounter.nextId += 1;
      let existing = switch (submissionHistory.get(caller)) {
        case (?list) list;
        case null List.empty<PharmacyTypes.SubmissionRecord>();
      };
      existing.add(record);
      submissionHistory.add(caller, existing);
    };
  };
};

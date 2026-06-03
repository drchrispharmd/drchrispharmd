import Storage "mo:caffeineai-object-storage/Storage";

module {
  // Submission record for patient history
  public type SubmissionRecord = {
    id : Nat;
    requestType : { #refill; #transfer };
    submittedAt : Int;
    status : { #received };
    refillData : ?RefillRequest;
    transferData : ?TransferRequest;
  };

  // Saved user profile for pre-population
  public type UserProfile = {
    name : Text;
    birthdate : Text;
    address : Text;
    phone : Text;
    email : Text;
  };

  // Pickup or delivery choice
  public type DeliveryChoice = { #pickup; #delivery };

  // Core request fields shared by refill and transfer
  public type RequestBase = {
    patientName : Text;
    birthdate : Text;
    address : Text;
    phone : Text;
    email : Text;
    prescriptions : [Text];  // names and/or numbers
    deliveryChoice : DeliveryChoice;
    documentBlobs : [Storage.ExternalBlob];  // uploaded file references
  };

  // Refill request (no extra fields beyond RequestBase)
  public type RefillRequest = RequestBase;

  // Transfer request adds source pharmacy details
  public type TransferRequest = {
    base : RequestBase;
    sourcePharmacyName : Text;
    sourcePharmacyLocation : Text;
    sourcePharmacyPhone : Text;
  };
};

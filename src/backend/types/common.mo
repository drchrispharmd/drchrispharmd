import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserId = Principal;
  public type Timestamp = Int;

  // Shared document blob reference
  public type DocumentBlob = Storage.ExternalBlob;
};

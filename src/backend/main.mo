import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import PharmacyTypes "types/pharmacy";
import ProfileMixin "mixins/profile-api";
import RequestsMixin "mixins/requests-api";
import HistoryMixin "mixins/history-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  let userProfiles = Map.empty<Principal, PharmacyTypes.UserProfile>();
  include ProfileMixin(accessControlState, userProfiles);

  let submissionHistory = Map.empty<Principal, List.List<PharmacyTypes.SubmissionRecord>>();
  let submissionCounter = { var nextId : Nat = 0 };
  include RequestsMixin(accessControlState, submissionHistory, submissionCounter);
  include HistoryMixin(submissionHistory);
};

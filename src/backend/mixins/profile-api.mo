import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import PharmacyTypes "../types/pharmacy";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Principal, PharmacyTypes.UserProfile>,
) {
  // Get saved profile for the caller (nil if not saved yet)
  public query ({ caller }) func getCallerUserProfile() : async ?PharmacyTypes.UserProfile {
    userProfiles.get(caller);
  };

  // Save or update profile data for the caller (must be authenticated user)
  public shared ({ caller }) func saveCallerUserProfile(profile : PharmacyTypes.UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to save profile");
    };
    userProfiles.add(caller, profile);
  };

  // Admin-accessible profile fetch
  public query ({ caller }) func getUserProfile(user : Principal) : async ?PharmacyTypes.UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };
};

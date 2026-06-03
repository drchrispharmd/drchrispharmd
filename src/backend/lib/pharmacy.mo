import Nat "mo:core/Nat";
import EmailClient "mo:caffeineai-email/emailClient";
import Types "../types/pharmacy";
import Text "mo:core/Text";

module {
  let PHARMACY_EMAIL = "drugstorecarmel@gmail.com";

  // Simple text replacement helper
  func textReplace(source : Text, search : Text, replacement : Text) : Text {
    let sourceChars = source.toArray();
    let searchChars = search.toArray();
    let sLen = sourceChars.size();
    let pLen = searchChars.size();
    if (pLen == 0) { return source };
    var result = "";
    var i = 0;
    label scan while (i < sLen) {
      if (i + pLen <= sLen) {
        var match = true;
        var j = 0;
        while (j < pLen) {
          if (sourceChars[i + j] != searchChars[j]) { match := false };
          j += 1;
        };
        if (match) {
          result #= replacement;
          i += pLen;
          continue scan;
        };
      };
      result #= Text.fromChar(sourceChars[i]);
      i += 1;
    };
    result;
  };

  // Build HTML email body for a refill request
  public func buildRefillEmailHtml(req : Types.RefillRequest, docCount : Nat) : Text {
    let delivery = switch (req.deliveryChoice) {
      case (#pickup) { "Pickup" };
      case (#delivery) { "Delivery" };
    };
    let prescList = if (req.prescriptions.size() == 0) {
      "<li><em>None provided</em></li>"
    } else {
      var items = "";
      for (p in req.prescriptions.vals()) {
        items #= "<li>" # p # "</li>";
      };
      items;
    };
    "<html><body style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px'>" #
    "<h2 style='color:#2563eb'>Carmel Drug Store — Refill Request</h2>" #
    "<table style='width:100%;border-collapse:collapse'>" #
    "<tr><td style='padding:8px;font-weight:bold'>Patient Name:</td><td style='padding:8px'>" # req.patientName # "</td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold'>Date of Birth:</td><td style='padding:8px'>" # req.birthdate # "</td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold'>Address:</td><td style='padding:8px'>" # req.address # "</td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold'>Phone:</td><td style='padding:8px'>" # req.phone # "</td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold'>Email:</td><td style='padding:8px'>" # req.email # "</td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold'>Fulfillment:</td><td style='padding:8px'>" # delivery # "</td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold;vertical-align:top'>Prescriptions:</td><td style='padding:8px'><ul style='margin:0;padding-left:20px'>" # prescList # "</ul></td></tr>" #
    "<tr><td style='padding:8px;font-weight:bold'>Documents Attached:</td><td style='padding:8px'>" # docCount.toText() # "</td></tr>" #
    "</table></body></html>"
  };

  // Build HTML email body for a transfer request
  public func buildTransferEmailHtml(req : Types.TransferRequest, docCount : Nat) : Text {
    let baseHtml = buildRefillEmailHtml(req.base, docCount);
    // Inject transfer section before closing body tag
    let transferSection =
      "<h3 style='color:#2563eb;margin-top:24px'>Source Pharmacy</h3>" #
      "<table style='width:100%;border-collapse:collapse'>" #
      "<tr><td style='padding:8px;font-weight:bold'>Pharmacy Name:</td><td style='padding:8px'>" # req.sourcePharmacyName # "</td></tr>" #
      "<tr><td style='padding:8px;font-weight:bold'>Location:</td><td style='padding:8px'>" # req.sourcePharmacyLocation # "</td></tr>" #
      "<tr><td style='padding:8px;font-weight:bold'>Pharmacy Phone:</td><td style='padding:8px'>" # req.sourcePharmacyPhone # "</td></tr>" #
      "</table>";
    // Replace Refill heading with Transfer heading and append pharmacy section
    let withHeading = textReplace(baseHtml, "Refill Request", "Transfer Request");
    textReplace(withHeading, "</body></html>", transferSection # "</body></html>");
  };

  // Send a refill request to the pharmacy email
  public func sendRefillEmail(req : Types.RefillRequest, docCount : Nat) : async EmailClient.SendResult {
    let html = buildRefillEmailHtml(req, docCount);
    await EmailClient.sendServiceEmail(
      "refill-requests",
      [PHARMACY_EMAIL],
      "Refill Request — " # req.patientName,
      html,
    );
  };

  // Send a transfer request to the pharmacy email
  public func sendTransferEmail(req : Types.TransferRequest, docCount : Nat) : async EmailClient.SendResult {
    let html = buildTransferEmailHtml(req, docCount);
    await EmailClient.sendServiceEmail(
      "transfer-requests",
      [PHARMACY_EMAIL],
      "Transfer Request — " # req.base.patientName,
      html,
    );
  };
};

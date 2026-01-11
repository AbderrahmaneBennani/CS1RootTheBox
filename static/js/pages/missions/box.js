$(document).ready(function () {
  var reader = new commonmark.Parser({ smart: true });
  var writer = new commonmark.HtmlRenderer({ safe: true });

  /* Markdown */
  $(".markdown").each(function () {
    var parsed = reader.parse($(this).text());
    var formatted = writer.render(parsed).trim();
    $(this).html(formatted.replaceAll("<a href=", '<a target="_blank" href='));
  });

  /* Flags */
  $("#capture-file-flag-modal").on("shown.bs.modal", function () {
    $("#flag-file").focus();
  });

  $("a[id^=capture-file-flag-button]").click(function () {
    $("#capture-file-flag-uuid").val($(this).data("uuid"));
  });

  $("#capture-file-flag-submit").click(function () {
    $("#capture-file-flag-form").submit();
  });

  $("#capture-text-flag-modal").on("shown.bs.modal", function () {
    $("#flag-token").focus();
  });

  $("a[id^=capture-text-flag-button]").click(function () {
    $("#capture-text-flag-uuid").val($(this).data("uuid"));
  });

  $("#capture-text-flag-submit").click(function () {
    $("#capture-text-flag-form").submit();
  });

  $("a[id^=capture-choice-flag-button]").click(function () {
    $("#capture-choice-flag-uuid").val($(this).data("uuid"));
    $("#choiceinput").empty();
    var choices = $(this).data("choices");
    for (choice in choices) {
      $("#choiceinput").append(
        '<div><input required name="multichoice" type="radio" style="margin-top: 0;" value="' +
          choices[choice].replace(/"/g, "__quote__") +
          '" />&nbsp;&nbsp;' +
          choices[choice] +
          "</div><br/>"
      );
    }
  });

  $("#capture-choice-flag-submit").click(function () {
    $("#choice-flag-token").val($("input[name=multichoice]:checked").val());
    $("#capture-choice-flag-form").submit();
  });

  $(".flag-expand").click(function () {
    var isHovered = $(".playstory").filter(function () {
      return $(this).is(":hover");
    });
    if ($(".playstory").length === 0 || isHovered.length === 0) {
      $(this).next(".flag-collapse").toggle();
      $(this).next().next(".flag-collapse").toggle();
    }
  });

  $(".showflag").click(function () {
    $("#showknownname").text($(this).data("name"));
    $("#showknownflag").text("Flag: " + $(this).data("flag"));
  });

  /* Hints */
  $("a[id^=purchase-hint-button]").click(function () {
    $("#purchase-hint-uuid").val($(this).data("uuid"));
    var price = $(this).data("price");
    hintdialog(price);
  });
  $("a[id^=purchase-flag-hint-button]").click(function () {
    //index is different on flags
    $("#purchase-hint-uuid").val($(this).data("uuid"));
    var price = $(this).data("price");
    hintdialog(price);
  });
  $("#purchase-hint-submit").click(function () {
    $("#purchase-hint-form").submit();
  });

  function hintdialog(price) {
    var bank = $("#hintbanking").val();
    if (price === "0") {
      $("#purchase-hint-text").text(
        "This hint is free.  Would you like to take it?"
      );
    } else if (bank == "true") {
      $("#purchase-hint-text").text(
        "Would you like to purchase this hint for $" + price + "?"
      );
    } else {
      $("#purchase-hint-text").text(
        "Would you like to take this hint for a deduction of " +
          price +
          " points?"
      );
    }
  }
  $("td").on("mouseenter mouseleave", function (e) {
    //Allows the hover background to include the flag hints
    var tbody = $(this).closest("tbody");
    if (tbody.hasClass("flagbody")) {
      if ($(this).hasClass("hidehovercolor")) {
        tbody.css("background-color", $(this).next().css("background-color"));
      } else {
        tbody.css("background-color", $(this).css("background-color"));
      }
    }
  });
  $("tbody").on("mouseleave", function (e) {
    $(this).css("background-color", "");
  });

  if ($("#box-materials").length > 0) {
    var data = { _xsrf: getCookie("_xsrf") };
    var subdir = $("#box-materials").data("subdir");
    $.post("/materials/" + subdir + "/", data, function (response) {
      $("#box-materials-tree").jstree({
        core: {
          themes: { name: "default-dark" },
          data: $.parseJSON(response)["children"],
        },
      });
    });
  }

  /* -------------------------------------------
       Corporation AutoTimer Logic (New Feature)
       ------------------------------------------- */
  function updateDetailTimer() {
    var timerSpan = $(".corp-timer-detail");
    if (timerSpan.length === 0) return;

    var startStr = timerSpan.data("start");
    var endStr = timerSpan.data("end");

    // Handle "None" strings from Python
    if (!startStr || startStr === "None") startStr = "";
    if (!endStr || endStr === "None") endStr = "";

    if (!startStr && !endStr) {
      timerSpan.text("No Timer Active").css("color", "#777");
      return;
    }

    var now = new Date().getTime();

    // Parse Dates (Explicitly treat as UTC by appending 'Z' if missing)
    var startDate = null;
    var endDate = null;

    if (startStr) {
      var cleanStart = startStr.replace(" ", "T");
      if (cleanStart.indexOf("Z") === -1) cleanStart += "Z";
      startDate = new Date(cleanStart);
    }

    if (endStr) {
      var cleanEnd = endStr.replace(" ", "T");
      if (cleanEnd.indexOf("Z") === -1) cleanEnd += "Z";
      endDate = new Date(cleanEnd);
    }

    var text = "";
    var color = "";

    // Timer Logic
    if (startDate && now < startDate.getTime()) {
      var diff = startDate.getTime() - now;
      text = "OPENS IN: " + formatTime(diff);
      color = "#f39c12"; // Orange
    } else if (endDate && now < endDate.getTime()) {
      var diff = endDate.getTime() - now;
      text = "CLOSES IN: " + formatTime(diff);
      color = "#2ecc71"; // Green
    } else if (endDate && now >= endDate.getTime()) {
      text = "LOCKED";
      color = "#c0392b"; // Red
    } else {
      text = "OPEN";
      color = "#2ecc71"; // Green
    }

    timerSpan.text(text).css("color", color);
  }

  function formatTime(ms) {
    var seconds = Math.floor((ms / 1000) % 60);
    var minutes = Math.floor((ms / (1000 * 60)) % 60);
    var hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
    var days = Math.floor(ms / (1000 * 60 * 60 * 24));

    if (days > 0) return days + "d " + hours + "h " + minutes + "m";
    return hours + "h " + minutes + "m " + seconds + "s";
  }

  // Initialize Timer if element exists
  if ($(".corp-timer-detail").length > 0) {
    updateDetailTimer();
    setInterval(updateDetailTimer, 1000);
  }
  /* ------------------------------------------- */

  if (window.history.replaceState) {
    location.hash = location.hash;
    window.history.replaceState(null, null, window.location.href);
  }
});

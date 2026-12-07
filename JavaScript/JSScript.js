/**
 * Sample JavaScript code for calendar.events.list
 * See instructions for running APIs Explorer code samples locally:
 * https://developers.google.com/explorer-help/guides/code_samples#javascript
 */

$.myjQuery = function () {
  $('#slideshow > div').height($(document).height() + 10);
  $('#slideshow > div:before').height($(document).height() + 10);
};

function openNav() {
  document.getElementById("mySidenav").style.width = "280px";
  document.getElementById("overlay").style.display = "block";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.getElementById("overlay").style.display = "none";
}


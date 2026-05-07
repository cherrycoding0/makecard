document.addEventListener("DOMContentLoaded", () => {
  // Date to count down to
  var targetDate = new Date("2024-07-17"); // Adjust time to your preferred time zone if necessary
  var unixTimestamp = targetDate.getTime() / 1000;

  // Set up FlipDown
  var flipdown = new FlipDown(unixTimestamp)

    // Start the countdown
    .start()

    // Do something when the countdown ends
    .ifEnded(() => {
      console.log("The countdown has ended!");
    });
});

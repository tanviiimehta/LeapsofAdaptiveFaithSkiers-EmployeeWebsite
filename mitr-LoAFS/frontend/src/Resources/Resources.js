import React from "react";

const Resources = () => {
  return (
    <div>
      <div id="Resource_ContentContainer">
        <div className="Resource_ContentBox">
          <h1>Frequently Asked Questions</h1>
          <h2>How do I fill out a timecard?</h2>
          <p>
            Go to the <a href="../timesheet">time sheet</a> page and start
            filling out the information for when you worked and for how long.
            You'll then automatically be given your salary for that time period.
          </p>
          <h2>How do I change my Profile information?</h2>
          <p>
            Go to where your profile is to view it. You can also click the
            "change" button on some elements to modify that element and change
            it. This may be necessary to complete certain paperwork for you, so
            do it asap.
          </p>
          <h2>How would I request a change to this website?</h2>
          <p>
            The source code is available to the company and freely able to be
            changed. You'll also be given access to comments and other
            documentation to understand the code better. Change as you so please
            see fit.
          </p>
        </div>
        <div className="Resource_ContentBox">
          <h1>Employee Info</h1>
          <h2>What information should be filled out?</h2>
          <p>
            As an employee you need to give your employer your full legal name,
            SSN, documentation of your right to work in the US, and you date of
            birth. This is all needed information to ensure you can get paid.
            All you need to do is verify the information is correct and
            appropriately fill out the time sheet.
          </p>
          <h2>How to get paid?</h2>
          <p>
            If you set something up with the company we can send money directly
            to your bank account instead of needing to pick up a check to get
            your money. This is the recommended method.
          </p>
        </div>
        <div className="Resource_ContentBox">
          <h1>Other Resources</h1>
          <h2>What do I need to do for non company resources?</h2>
          <p>
            I recommended specking with a higher up to know what resources are
            needed for non-time-sheet related information. This was simply meant
            to make paying employees easier, everything is still the same old
            tool you would always see in other companies.
          </p>
          <h2>Mental Health problems?</h2>
          <p>
            It is unfortunate that you are having mental health problems. I
            recommend you speak with a therapist or a mental health professional
            to get the help you need. You can find the numbers and information
            for these professionals on the internet. Please seek help
            immediately, know that we are always here for you, and get better
            soon.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Resources;

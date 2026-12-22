---
title: Partner Portal Release Notes
---

<p>Below you can find notes regarding features added and bugs addressed in the portal. Click the plus icon to view the notes for a specific release. Releases are ordered with most recent at the top.<p>

<dl class="usa-accordion usa-accordion--bordered">

{% include accordion.html id="track-2026-12-22"
                          accordion_id="user-key-2026-12-22"
                          title="2026-12-22"
                          content="
### User-Facing Improvements
* Add 'Proofing Handoff Finalization Issues' to user friction chart — new data may not show up until January
* Adding weekly reports to CSV, limited to internal admins for now
* First steps to adding Categories to CSV
* Add two previous months of data to the reports CSV. This is potentially a breaking change because it updates the CSV download's column headers.

### Bug Fixes
* Update handling of config promotion requests to work with suspended Zendesk tickets and log more information"
%}

{% include accordion.html id="track-2026-12-18"
                          accordion_id="user-key-2026-12-18"
                          title="2026-12-18"
                          content="
### Bug Fixes
* Update total auths summary under usage to include all auths. Previously this was only counting once some users who authenticated multiple times throughout the month. Since this is the usage report, it should count every usage."
%}

{% include accordion.html id="track-2026-12-09"
                          accordion_id="user-key-2026-12-09"
                          title="2026-12-09"
                          content="
### User-Facing Improvements
* Improve push notification URL description

### Bug Fixes
* Fix Accordion Access Level Titles and Descriptions"
%}

{% include accordion.html id="track-2026-11-19"
                          accordion_id="user-key-2026-11-19"
                          title="2026-11-19"
                          content="
### User-Facing Improvements
* Improve Zendesk form links based on current environment
* Form-src blocking survey"
%}

{% include accordion.html id="track-2026-11-16"
                          accordion_id="user-key-2026-11-16"
                          title="2026-11-16"
                          content="
### Bug Fixes
* Clicking 'Back to Login.gov Partner Portal' in the IdP should go to the Portal landing page instead of returning a 503 error
* Service provider updates shouldn't publish to the IdP when saving in a prod-like environment"
%}

{% include accordion.html id="track-2026-11-04"
                          accordion_id="user-key-2026-11-04"
                          title="2026-11-04"
                          content="
### User-Facing Improvements
* Show the previous month in the report date list only once the 4th of the month arrives"
%}

{% include accordion.html id="track-2026-10-28"
                          accordion_id="user-key-2026-10-28"
                          title="2026-10-28"
                          content="
### User-Facing Improvements
* Update bar chart colors with the goal of making the charts easier to read. Align bars and legend on IdV Path to Access Rate chart.
* Chart fonts match rest of site
* Add plain language metric descriptions to the CSV export

### Bug Fixes
* Link on the Teams->Users page directed to teams/all but that URL isn’t available to non-admins."
%}

{% include accordion.html id="track-2026-10-15"
                          accordion_id="user-key-2026-10-15"
                          title="2026-10-15"
                          content="
### User-Facing Improvements
* Update design system to version 9.6, which includes a variety of modest site layout improvements"
%}

{% include accordion.html id="track-2026-10-07"
                          accordion_id="user-key-2026-10-07"
                          title="2026-10-07"
                          content="
### User-Facing Improvements
* Update design system to version 9.6, which includes a variety of modest site layout improvements
* Use Select placeholder before user input"
%}

{% include accordion.html id="track-2026-09-23"
                          accordion_id="user-key-2026-09-23"
                          title="2026-09-23"
                          content="
### User-Facing Improvements
* Add Issuer to heading
* Reports are no longer in Beta."
%}

{% include accordion.html id="track-2026-09-16"
                          accordion_id="user-key-2026-09-16"
                          title="2026-09-16"
                          content="
### User-Facing Improvements
* Reports are no longer in Beta.
* Use captions for formatting and keep description with downloaded charts

### Bug Fixes
* Fraudsters Blocked Labels
* Broken redirect
* Revert changes introduced in c24005c5565877d28c2a86229c48e5828371ca45"
%}

{% include accordion.html id="track-2026-09-10"
                          accordion_id="user-key-2026-09-10"
                          title="2026-09-10"
                          content="
### Bug Fixes
* Webkit browsers do not allow `display: none` on <options>
* Fix crash when uploading a non-PEM file as a certificate"
%}

{% include accordion.html id="track-2026-09-02"
                          accordion_id="user-key-2026-09-02"
                          title="2026-09-02"
                          content="
### User-Facing Improvements
* Give all roles access to the Authentication and Identity Verification report tabs"
%}

{% include accordion.html id="track-2026-08-27"
                          accordion_id="user-key-2026-08-27"
                          title="2026-08-27"
                          content="
### Bug Fixes
* Fix em-dash overlap on Safari browsers
* Update working around authentication summary stats"
%}

{% include accordion.html id="track-2026-08-20"
                          accordion_id="user-key-2026-08-20"
                          title="2026-08-20"
                          content="
### User-Facing Improvements
* Adds icon after all external links so users know the link will take them away from the Partner Portal.
* Added Fraud tab for Partner Admins

### Bug Fixes
* Update working around authentication summary stats"
%}

{% include accordion.html id="track-2026-08-12"
                          accordion_id="user-key-2026-08-12"
                          title="2026-08-12"
                          content="
### User-Facing Improvements
* Added Fraud tab for Partner Admins

### Bug Fixes
* Logingov Readonly users now have access to all reports"
%}

{% include accordion.html id="track-2026-08-05"
                          accordion_id="user-key-2026-08-05"
                          title="2026-08-05"
                          content="
### User-Facing Improvements
* Switch charting library to Highcharts for better Accessibility
"
%}

{% include accordion.html id="track-2026-07-29"
                          accordion_id="user-key-2026-07-29"
                          title="2026-07-29"
                          content="

### Bug Fixes
* Revert changes introduced in c0eca546ba89213f6860cb486e54706743a13d2a
* Add X-padding to Tabs on ≥ Tablet size
* Align Disk and S3 sources and replace non-existent method call"
%}

{% include accordion.html id="track-2026-07-22"
                          accordion_id="user-key-2026-07-22"
                          title="2026-07-22"
                          content="
### Bug Fixes
* Align Disk and S3 sources and replace non-existent method call
* Fixes requested_url handling"
%}

{% include accordion.html id="track-2026-07-15"
                          accordion_id="user-key-2026-07-15"
                          title="2026-07-15"
                          content="
### User-Facing Improvements
* Report MVP: Dropdown filtering reports-- Service Provider Part 2b

### Bug Fixes
* Partner Admins on one team can see reports for all their teams"
%}

</dl>


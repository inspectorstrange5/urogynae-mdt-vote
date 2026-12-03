# Urogynae MDT pro-forma — team vote

Team members vote on each item of the draft MDT referral pro-forma: don't include, include (optional) or include (mandatory).

- `index.html`: voting page. "Send votes" opens the voter's email app with their votes.
- `tally.html`: paste the vote emails to see the counts and where the team disagrees.
- `form/`: the v4 draft form, for reference.
- `criteria.js`: the list of items. Votes are encoded by position, so only append new items and bump `CRITERIA_VERSION`.

Votes are not stored on any server.

# Delay Beacon — catering menu approvals

**Vote code: VA-00311** · **Paid pilot: US$39 per team**

Delay Beacon tracks menu approvals and prepares manual WhatsApp reminders for
the next person in the workflow. Choose English, हिन्दी (Hindi), मराठी (Marathi)
or தமிழ் (Tamil) in the header. The interface and reminders switch together;
names, menu descriptions and notes stay as entered.

## Start

Open `index.html` in a modern browser. No build or installation is required.
For consistent browser storage, serve the folder from a fixed origin, for example:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000. Keep using the same browser profile and address.
Approvals, phone numbers, alert history and feedback are stored in localStorage
on this device. Clearing site data removes them. There is no account or team sync.

## Run the one-day experiment

1. Select **Remove sample menus** below the queue before entering real events.
2. Select **New approval**. Enter the event, menu, approver, next person and
   deadline in local time. Include a country code with the optional WhatsApp
   number, e.g. `+91` followed by ten digits, without spaces.
3. Keep the dashboard open. A pending menu becomes **Due soon** within two hours
   of its deadline and **Delayed** after it passes. The dashboard rechecks every
   30 seconds while idle. Select a summary card or use search and filters.
4. Select **Send alert**. Review the message, open WhatsApp, select the recipient
   if needed and send it there. Return and choose **Mark as sent** only after
   sending. This is a manual record, not a delivery receipt.
5. In **Alert log**, tick **Avoided a follow-up** once for each alert that
   prevented an additional chase. At day's end, select the experiment date
   and compare the two totals. Outcomes count toward the original alert date.
6. Select an event name or `…` to edit it, mark it approved or delete it.

## Test the price

Ask three teams: “Would you pay $39 to try Delay Beacon for your catering
approvals? What would stop you?” Save each team's response and objections
in **Pilot tracker**. Review these notes before investing in automation.
The tracker records outreach; it does not contact teams or collect payments.

## Tests

Run `node --test` with Node.js 20+ to check deadline transitions and daily counts.

## License and assets

Code and original illustration: [MIT](LICENSE). DM Sans is bundled under
the [SIL Open Font License](font-license.txt). Sample food photos are from
[Unsplash](https://unsplash.com/license); the numeric filenames correspond
to `https://images.unsplash.com/photo-<filename without extension>`.
The [curry photo](https://images.unsplash.com/photo-1585937421612-70a008356fbe)
is saved as `curry.jpg`.

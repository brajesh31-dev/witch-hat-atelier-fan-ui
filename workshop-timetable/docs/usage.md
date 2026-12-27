# Workshop Timetable: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set generic Paper sample and add default mock desk/time, repeat rejected. Choose alternate desk at same time and add permitted. Remove first displayed card. No actual booking.

## Exact native interaction walkthrough

1. Fill `#name` to `Paper sample`. Expect `#summary` text = `0 SESSIONS`.
2. Click `#reserve`. Expect `#summary` text = `1 SESSIONS`.
3. Click `#reserve`. Expect `#summary` text = `1 SESSIONS`; `#status` text = `Desk already reserved`.
4. Select `#room` to `Garden desk`. Expect `#summary` text = `1 SESSIONS`.
5. Click `#reserve`. Expect `#summary` text = `2 SESSIONS`.
6. Click `#sessions .card:first-child button`. Expect `#summary` text = `1 SESSIONS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank name ignored without status; conflict only identical desk/time. Status Desk already reserved remains after valid change. Sorting display does not mutate list; no network or durable schedule.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.

#!/usr/bin/env bun
const url = process.argv[2];
if (!url) { console.error('Usage: req <url>'); process.exit(1); }
const res = await fetch(url);
console.log(res.status, res.statusText);

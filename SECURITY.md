# Security

Please report security problems **privately**: open a [private security advisory](https://github.com/lakeba/claude-control-room/security/advisories/new). Don't open a public issue.

Useful to include: what you found, how to reproduce it, and what a board's owner or viewer could do because of it.

What we care most about:

- anything that lets a board's text, data or attachments run code in the page (the page escapes all data and only follows `https://` and `/_blob/` links);
- anything that lets a viewer write when they should only read;
- anything in `SKILL.md` that could lead Claude to act without the owner's yes.

We reply within a few days and credit you in the release notes if you'd like.
